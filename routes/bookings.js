const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Car = require("../models/Car");
const sgMail = require("@sendgrid/mail");
const isEmailEnabled = !!process.env.SENDGRID_API_KEY && process.env.SENDGRID_API_KEY.startsWith("SG.");
const SENDGRID_FROM = process.env.SENDGRID_FROM || "your_verified_sender@example.com";
if (isEmailEnabled) {
  try { sgMail.setApiKey(process.env.SENDGRID_API_KEY); } catch {}
}

router.post("/", async (req, res) => {
  try {
    const { carId, user, userEmail, fromDate, toDate } = req.body;

    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ message: "Car not found" });

    // Check overlapping bookings
    const existingBookings = await Booking.find({ carId });
    const overlap = existingBookings.some((b) => {
      const bookedFrom = new Date(b.fromDate);
      const bookedTo = new Date(b.toDate);
      return new Date(fromDate) <= bookedTo && new Date(toDate) >= bookedFrom;
    });

    if (overlap) return res.status(400).json({ message: "Car is already booked in this date range." });

    // Calculate rental duration and amounts
    // Parse dates in local timezone (avoid UTC off-by-one issues)
    const toLocalDate = (isoDateStr) => {
      const d = new Date(isoDateStr);
      return new Date(d.getFullYear(), d.getMonth(), d.getDate());
    };
    const from = toLocalDate(fromDate);
    const to = toLocalDate(toDate);
    const computedDays = Math.ceil((to - from) / (1000 * 60 * 60 * 24));
    // Enforce minimum 1 day charge if same-day booking or invalid range
    const daysDiff = Number.isFinite(computedDays) && computedDays > 0 ? computedDays : 1;
    
    // Ensure car.rent is a valid number (handle strings like "₹800" or "800/day").
    // Fallback to client-provided carRent only if DB value is missing.
    const rentRaw = (car && car.rent != null) ? car.rent : req.body?.carRent;
    const parsedRent = typeof rentRaw === 'number' && isFinite(rentRaw)
      ? rentRaw
      : Number(String(rentRaw ?? '').toString().replace(/[^\d.]/g, ''));
    const dailyRent = Number.isFinite(parsedRent) ? parsedRent : 0;
    if (dailyRent <= 0) {
      return res.status(400).json({ message: "Invalid car rental price" });
    }
    
    const totalAmount = daysDiff * dailyRent;
    const advanceAmount = Math.round(totalAmount * 0.3); // 30% advance

    const booking = new Booking({
      carId,
      carName: car.name,
      user,
      userEmail,
      fromDate,
      toDate,
      totalAmount,
      advanceAmount,
      paymentStatus: "pending",
      status: "pending"
    });

    await booking.save();

    // Send confirmation email (optional)
    if (isEmailEnabled) {
      const msg = {
        to: userEmail,
        from: SENDGRID_FROM,
        subject: "Car Booking Confirmation",
        text: `Hello ${user},\n\nYou have successfully booked ${car.name} from ${new Date(fromDate).toLocaleDateString()} to ${new Date(toDate).toLocaleDateString()}.\n\nThank you!`,
      };
      sgMail.send(msg).catch(err => console.error("SendGrid error:", err?.response?.body || err));
    }

    res.json({ message: "Booking saved successfully!", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid booking ID format" });
    }

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Calculate refund based on cancellation policy
    const now = new Date();
    const bookingStart = new Date(booking.fromDate);
    const daysUntilStart = Math.ceil((bookingStart - now) / (1000 * 60 * 60 * 24));
    
    let refundAmount = 0;
    let refundMessage = "";
    
    if (daysUntilStart >= 7) {
      // Full refund if cancelled 7+ days before
      refundAmount = booking.advanceAmount;
      refundMessage = "Full refund processed (cancelled 7+ days in advance)";
    } else if (daysUntilStart >= 3) {
      // 50% refund if cancelled 3-6 days before
      refundAmount = Math.round(booking.advanceAmount * 0.5);
      refundMessage = "50% refund processed (cancelled 3-6 days in advance)";
    } else if (daysUntilStart >= 1) {
      // 25% refund if cancelled 1-2 days before
      refundAmount = Math.round(booking.advanceAmount * 0.25);
      refundMessage = "25% refund processed (cancelled 1-2 days in advance)";
    } else {
      // No refund if cancelled on the day or after
      refundAmount = 0;
      refundMessage = "No refund (cancelled on day of booking or later)";
    }

    // Update booking with refund info before deletion
    booking.refundAmount = Number(refundAmount) || 0;
    booking.paymentStatus = (Number(refundAmount) || 0) > 0 ? "refunded" : "pending";
    booking.status = "cancelled";
    await booking.save({ validateModifiedOnly: true });

    await Booking.findByIdAndDelete(id);

    // Send cancellation email (optional)
    if (isEmailEnabled) {
      const msg = {
        to: booking.userEmail,
        from: SENDGRID_FROM,
        subject: "Car Booking Cancelled",
        text: `Hello ${booking.user},\n\nYour booking for ${booking.carName} from ${new Date(booking.fromDate).toLocaleDateString()} to ${new Date(booking.toDate).toLocaleDateString()} has been cancelled.\n\nRefund Details:\n- Advance Paid: ₹${booking.advanceAmount}\n- Refund Amount: ₹${refundAmount}\n- Policy: ${refundMessage}\n\nThank you!`,
      };
      sgMail.send(msg).catch(err => console.error("SendGrid error:", err?.response?.body || err));
    }

    res.json({ 
      message: `Booking cancelled successfully! ${refundMessage}`,
      refundAmount,
      refundMessage
    });
  } catch (err) {
    console.error("Error cancelling booking:", err);
    if (err?.name === "CastError") {
      return res.status(400).json({ message: "Invalid booking ID" });
    }
    res.status(500).json({ message: "Failed to cancel booking" });
  }
});

router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Extend booking end date
router.patch("/:id/extend", async (req, res) => {
  try {
    const id = req.params.id;
    const { newToDate } = req.body;

    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid booking ID format" });
    }
    if (!newToDate) {
      return res.status(400).json({ message: "newToDate is required" });
    }

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const car = await Car.findById(booking.carId);
    if (!car) return res.status(404).json({ message: "Car not found" });

    const currentTo = new Date(booking.toDate);
    const requestedTo = new Date(newToDate);

    // Normalize to date-only
    const toLocalDate = (isoDateStr) => {
      const d = new Date(isoDateStr);
      return new Date(d.getFullYear(), d.getMonth(), d.getDate());
    };
    const normCurrentTo = toLocalDate(currentTo);
    const normRequestedTo = toLocalDate(requestedTo);

    if (!(normRequestedTo > normCurrentTo)) {
      return res.status(400).json({ message: "Extension date must be after current end date" });
    }

    // Check overlap with other bookings of the same car
    const existing = await Booking.find({ carId: booking.carId, _id: { $ne: booking._id } });
    const overlap = existing.some((b) => {
      const bookedFrom = toLocalDate(b.fromDate);
      const bookedTo = toLocalDate(b.toDate);
      return bookedFrom <= normRequestedTo && bookedTo >= toLocalDate(booking.fromDate);
    });
    if (overlap) {
      return res.status(400).json({ message: "Cannot extend: car is booked in the requested period" });
    }

    // Determine daily rent (same logic as create)
    const rentRaw = (car && car.rent != null) ? car.rent : booking.totalAmount; // fallback shouldn't happen
    const parsedRent = typeof rentRaw === 'number' && isFinite(rentRaw)
      ? rentRaw
      : Number(String(rentRaw ?? '').toString().replace(/[^\d.]/g, ''));
    const dailyRent = Number.isFinite(parsedRent) ? parsedRent : 0;
    if (dailyRent <= 0) {
      return res.status(400).json({ message: "Invalid car rental price for extension" });
    }

    // Calculate additional days and amount
    const currentDays = Math.ceil((normCurrentTo - toLocalDate(booking.fromDate)) / (1000 * 60 * 60 * 24));
    const newDays = Math.ceil((normRequestedTo - toLocalDate(booking.fromDate)) / (1000 * 60 * 60 * 24));
    const addedDays = Math.max(0, newDays - currentDays);
    const additionalAmount = addedDays * dailyRent;

    booking.toDate = normRequestedTo;
    booking.totalAmount = booking.totalAmount + additionalAmount;
    await booking.save();

    return res.json({
      message: `Booking extended by ${addedDays} day(s)`,
      booking,
      additionalAmount,
      addedDays
    });
  } catch (err) {
    console.error("Error extending booking:", err);
    return res.status(500).json({ message: "Failed to extend booking" });
  }
});

// Process advance payment
router.patch("/:id/advance-payment", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.paymentStatus !== "pending") {
      return res.status(400).json({ message: "Payment already processed" });
    }

    booking.paymentStatus = "advance_paid";
    booking.status = "confirmed";
    await booking.save();

    res.json({ 
      message: "Advance payment processed successfully",
      booking 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Process full payment
router.patch("/:id/full-payment", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.paymentStatus !== "advance_paid") {
      return res.status(400).json({ message: "Advance payment required first" });
    }

    booking.paymentStatus = "fully_paid";
    await booking.save();

    res.json({ 
      message: "Full payment processed successfully",
      booking 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update booking status (admin use)
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["pending", "confirmed", "completed", "cancelled"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const id = req.params.id;
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid booking ID format" });
    }

    const update = { status };
    if (status === "completed") {
      update.paymentStatus = "fully_paid";
    }

    const updated = await Booking.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: false }
    );

    if (!updated) return res.status(404).json({ message: "Booking not found" });

    return res.json({ message: "Booking status updated", booking: updated });
  } catch (err) {
    console.error("Error updating booking status:", err);
    if (err?.name === "CastError") {
      return res.status(400).json({ message: "Invalid booking ID" });
    }
    return res.status(500).json({ message: "Failed to update booking status" });
  }
});

module.exports = router;
