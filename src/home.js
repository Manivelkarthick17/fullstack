import React from "react";

const vehicles = [
  
  {name:"Alto K10",Rent:"₹700/day",topSpeed:"150 km/h",mileage:"24 km/l",Seater:"5 Seater",image:"/image/alto-k10-exterior-right-front-three-quarter-62.avif"},
  {name:"Baleno",Rent:"₹800/day",topSpeed:"140 km/h",mileage:"23 km/l",Seater:"5 Seater",image:"/image/baleno-exterior-right-front-three-quarter-71.avif"},
  {name:"Thar",Rent:"₹1000/day",topSpeed:"120 km/h",mileage:"13 km/l",Seater:"5 Seater",image:"/image/thar-exterior-right-front-three-quarter-37.avif"},
  {name:"Sonet",Rent:"₹800/day",topSpeed:"120 km/h",mileage:"21 km/l",Seater:"5 Seater",image:"/image/sonet-exterior-right-front-three-quarter-11.avif"},
  {name:"Scorpio N",Rent:"₹1100/day",topSpeed:"150 km/h",mileage:"15 km/l",Seater:"7 Seater",image:"/image/scorpio-n-exterior-right-front-three-quarter-77.avif"},
  {name:"Innova Crysta",Rent:"₹1300/day",topSpeed:"160 km/h",mileage:"12 km/l",Seater:"7 Seater",image:"/image/innova-crysta-exterior-right-front-three-quarter-2.avif"},
  {name:"Ertiga",Rent:"₹950/day",topSpeed:"155 km/h",mileage:"19 km/l",Seater:"7 Seater",image:"/image/ertiga-exterior-right-front-three-quarter-5.avif"},
  {name:"Dzire",Rent:"₹750/day",topSpeed:"145 km/h",mileage:"22 km/l",Seater:"5 Seater",image:"/image/dzire-exterior-right-front-three-quarter-27.avif"},
  {name:"Creta",Rent:"₹1000/day",topSpeed:"165 km/h",mileage:"17 km/l",Seater:"5 Seater",image:"/image/creta-exterior-right-front-three-quarter-5.avif"},
  {name:"Venue",Rent:"₹850/day",topSpeed:"160 km/h",mileage:"18 km/l",Seater:"5 Seater",image:"/image/venue-exterior-right-front-three-quarter-16.avif"},
  {name:"Seltos",Rent:"₹950/day",topSpeed:"170 km/h",mileage:"16 km/l",Seater:"5 Seater",image:"/image/seltos-exterior-right-front-three-quarter-3.avif"},
  {name:"Carens",Rent:"₹1150/day",topSpeed:"165 km/h",mileage:"15 km/l",Seater:"7 Seater",image:"/image/carens-exterior-right-front-three-quarter-6.avif"},
  {name:"XUV700",Rent:"₹1400/day",topSpeed:"180 km/h",mileage:"14 km/l",Seater:"7 Seater",image:"/image/xuv700-exterior-right-front-three-quarter-4.avif"},
  {name:"Safari",Rent:"₹1200/day",topSpeed:"165 km/h",mileage:"14 km/l",Seater:"7 Seater",image:"/image/safari-facelift-exterior-right-front-three-quarter-39.avif"},
  {name:"Harrier",Rent:"₹1100/day",topSpeed:"170 km/h",mileage:"15 km/l",Seater:"5 Seater",image:"/image/harrier-exterior-right-front-three-quarter-6.avif"},
  {name:"Triber",Rent:"₹750/day",topSpeed:"150 km/h",mileage:"20 km/l",Seater:"7 Seater",image:"/image/triber-exterior-right-front-three-quarter-10.avif"},
  {name:"Kwid",Rent:"₹600/day",topSpeed:"130 km/h",mileage:"22 km/l",Seater:"5 Seater",image:"/image/kwid-exterior-right-front-three-quarter-37.webp"},
  {name:"City",Rent:"₹950/day",topSpeed:"170 km/h",mileage:"18 km/l",Seater:"5 Seater",image:"/image/city-exterior-right-front-three-quarter-78.webp"},
  {name:"Amaze",Rent:"₹800/day",topSpeed:"160 km/h",mileage:"19 km/l",Seater:"5 Seater",image:"/image/amaze-exterior-right-front-three-quarter-4.webp"},
  {name:"Fortuner",Rent:"₹1800/day",topSpeed:"190 km/h",mileage:"12 km/l",Seater:"7 Seater",image:"/image/fortuner-exterior-right-front-three-quarter-21.avif"},
  {name:"Ciaz",Rent:"₹850/day",topSpeed:"165 km/h",mileage:"20 km/l",Seater:"5 Seater",image:"/image/ciaz-exterior-right-front-three-quarter-3.avif"},
  {name:"i20",Rent:"₹800/day",topSpeed:"160 km/h",mileage:"21 km/l",Seater:"5 Seater",image:"/image/i20-exterior-right-front-three-quarter-7.avif"}
];




function Home() {
  

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <style>{`
        .hero-light {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(1200px 600px at -10% -20%, rgba(37,99,235,0.10), transparent 60%),
            radial-gradient(1000px 500px at 110% 10%, rgba(6,182,212,0.08), transparent 60%),
            var(--bg);
        }
        .card-hover { transition: transform .18s ease, box-shadow .18s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 30px rgba(2,6,23,0.12); }
        .scroll-hide { scrollbar-width: none; }
        .scroll-hide::-webkit-scrollbar { display: none; }
        .grad-text { background: linear-gradient(90deg, var(--brand), var(--accent)); -webkit-background-clip: text; background-clip: text; color: transparent; }
      `}</style>
      {/* Hero */}
      <section className="hero-light" style={{ color: "var(--text)", padding: "78px 20px 56px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "28px", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "48px", lineHeight: 1.15 }}><span className="grad-text">Find your next ride</span> effortlessly</h1>
            <p style={{ marginTop: "14px", color: "var(--muted)", fontSize: "17px" }}>
              Fresh look. Faster booking. Better prices. Start your trip in minutes.
            </p>
            <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
              <a href="/login" style={{
                padding: "12px 16px",
                background: "linear-gradient(135deg, var(--brand), var(--brand-600))",
                color: "#ffffff",
                borderRadius: "12px",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 12px 24px rgba(37,99,235,0.22)"
              }}>Get Started</a>
              <a href="/signup" style={{
                padding: "12px 16px",
                background: "#ffffff",
                color: "var(--text)",
                border: "1px solid rgba(2,6,23,0.08)",
                borderRadius: "12px",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 8px 18px rgba(2,6,23,0.06)"
              }}>Create Account</a>
            </div>
          </div>
          <div className="card" style={{ borderRadius: "16px", padding: "12px" }}>
            <img src="/image/creta-exterior-right-front-three-quarter-5.avif" alt="Featured Car" style={{ width: "100%", borderRadius: "12px", objectFit: "cover", height: "340px" }} />
          </div>
        </div>
        {/* Stats as text, no boxes */}
        <div style={{ maxWidth: "1100px", margin: "20px auto 0", display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ fontWeight: 800 }}>+50 Cars</div>
          <span className="muted">•</span>
          <div style={{ fontWeight: 800 }}>+20 Cities</div>
          <span className="muted">•</span>
          <div style={{ fontWeight: 800 }}>24/7 Support</div>
        </div>
      </section>

      {/* Minimal Benefits (no boxes) */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "24px 20px" }}>
        <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px", listStyle: "none", padding: 0, margin: 0 }}>
          {[
            { title: "No hidden fees", desc: "Transparent pricing with every quote." },
            { title: "Modern fleet", desc: "From compact to SUV, pick your style." },
            { title: "Instant booking", desc: "Reserve and hit the road, fast." },
            { title: "Always here", desc: "24/7 chat and phone support." }
          ].map((f, i) => (
            <li key={i} style={{ padding: "6px 0" }}>
              <div style={{ fontWeight: 700 }}>{f.title}</div>
              <div style={{ color: "var(--muted)", fontSize: "14px" }}>{f.desc}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* Car rental details */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "8px 20px 36px" }}>
        <h3 style={{ marginTop: 0 }}>Why rent with CarRent?</h3>
        <div style={{ color: "var(--muted)", lineHeight: 1.7 }}>
          Choose from a modern fleet, enjoy transparent pricing, and book instantly. Our cars are
          maintained and sanitized routinely. Need help? Our support team is here 24/7. Pick-up and
          drop-off options available across the city.
        </div>
      </section>

      {/* Footer CTA */}
      <section style={{ background: "#ffffff", color: "var(--text)", padding: "24px 20px", borderTop: "1px solid rgba(2,6,23,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <div>
            <h3 style={{ margin: 0 }}>Ready to hit the road?</h3>
            <p style={{ margin: 0, marginTop: 6, color: "var(--muted)" }}>Sign in or create an account to start booking.</p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <a href="/login" style={footerBtnPrimary}>Login</a>
            <a href="/signup" style={footerBtnSecondary}>Sign up</a>
          </div>
        </div>
      </section>
    </div>
  );
}

 

const footerBtnPrimary = {
  padding: "10px 14px",
  background: "#22c55e",
  color: "#0b1120",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: 700
};

const footerBtnSecondary = {
  padding: "10px 14px",
  background: "transparent",
  color: "#e5e7eb",
  border: "1px solid #e5e7eb33",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: 600
};

export default Home;
 