import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Signup from "./signup";
import Home from "./home";
import Login from "./login";
import LoginHome from "./loginhome";
import Booking from "./booking";
import Contact from "./contact";
import AdminDashboard from "./AdminDashboard";
import Profile from "./profile";
import AdminLogin from "./adminLogin";
import AdminProfile from "./adminProfile";
import AdminSettings from "./AdminSettings";
import CarManagement from "./CarManagement";
import BookingManagement from "./BookingManagement";
import AnalyticsDashboard from "./AnalyticsDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem("isAdmin") === "true");

  useEffect(() => {
    const savedUser = localStorage.getItem("username");
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem("username", username);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("username");
    setIsAdmin(false);
    localStorage.removeItem("isAdmin");
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("isAdmin");
  };

  const sharedLinks = isAdmin
    ? [
        { to: "/admin", label: "Dashboard" },
        { to: "/admin/cars", label: "Cars" },
        { to: "/admin/bookings", label: "Bookings" },
        { to: "/admin/analytics", label: "Analytics" },
        { to: "/admin-profile", label: "Profile" },
      ]
    : [
        { to: "/", label: "Home" },
        ...(user ? [{ to: "/profile", label: "Profile" }] : [
          { to: "/login", label: "Login" },
          { to: "/signup", label: "Signup" },
        ]),
        { to: "/contact", label: "Contact" },
        { to: "/admin-login", label: "Admin Login" },
      ];

  return (
    <Layout
      links={sharedLinks}
      right={
        isAdmin ? (
          <button className="btn-primary" onClick={handleAdminLogout}>Logout</button>
        ) : user ? (
          <button className="btn-primary" onClick={handleLogout}>Logout</button>
        ) : null
      }
    >
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <LoginHome username={user} onLogout={handleLogout} />
            ) : (
              <Home />
            )
          }
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route
          path="/loginhome"
          element={<LoginHome username={user} onLogout={handleLogout} />}
        />
        <Route path="/Booking" element={<Booking username={user} />} />
        <Route
          path="/admin"
          element={isAdmin ? <AdminDashboard /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/cars"
          element={isAdmin ? <CarManagement /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/bookings"
          element={isAdmin ? <BookingManagement /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/analytics"
          element={isAdmin ? <AnalyticsDashboard /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/settings"
          element={isAdmin ? <AdminSettings /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin-profile"
          element={isAdmin ? <AdminProfile /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route path="/admin-login" element={<AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />} />
        <Route path="/contact" element={<Contact />} />
        {user && <Route path="/profile" element={<Profile username={user} />} />}
      </Routes>
    </Layout>
  );
}

export default App;
