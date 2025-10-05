import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/login", formData);
      const message = res?.data?.message || "Login successful";
      const username = res?.data?.username || res?.data?.user?.username || formData.email.split("@")[0];
      alert(message);
      onLogin(username);
      navigate("/loginhome");
    } catch (err) {
      if (err.response && err.response.data) {
        alert(err.response.data.message);
      } else {
        alert("Server not responding or network error");
      }
    }
  };

  // Google Login
  useEffect(() => {
    /* global google */
    const handleGoogleResponse = async (response) => {
      try {
        const res = await axios.post("/google-login", {
          token: response.credential,
        });

        const message = res?.data?.message || "Google login successful";
        const username = res?.data?.username || res?.data?.user?.username || "User";
        alert(message);
        onLogin(username);
        navigate(res?.data?.redirect || "/loginhome");
      } catch (err) {
        alert("Google login failed!");
      }
    };

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      google.accounts.id.initialize({
        client_id:
          "137101670427-ktrf37052bda1n7acqc0im6eb81f9tlp.apps.googleusercontent.com",
        callback: handleGoogleResponse,
      });

      google.accounts.id.renderButton(
        document.getElementById("googleSignInDiv"),
        { theme: "outline", size: "large", width: "100%", text: "continue_with" }
      );
    };
  }, [navigate, onLogin]);

  return (
    <div className="container" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", alignItems: "center", minHeight: "calc(100vh - 120px)" }}>
      <style>{`
        .panel {
          background: var(--bg-elev);
          border: 1px solid rgba(2,6,23,0.08);
          border-radius: 14px;
          box-shadow: var(--shadow);
        }
      `}</style>
      <div style={{ padding: "20px" }}>
        <h1 style={{ margin: 0, fontSize: "42px", lineHeight: 1.15 }}>
          Welcome back to <span style={{ color: "var(--brand)" }}>CarRent</span>
        </h1>
        <p style={{ color: "var(--muted)", marginTop: "8px" }}>Login to continue your booking journey.</p>
        <div className="panel" style={{ marginTop: "18px", borderRadius: "14px", overflow: "hidden" }}>
          <img src="/image/xuv700-exterior-right-front-three-quarter-4.avif" alt="Car" style={{ width: "100%", maxWidth: 560, height: 300, objectFit: "cover", display: "block" }} />
        </div>
      </div>
      <div className="card" style={{ padding: 24, borderRadius: 16, width: 380, justifySelf: "center", textAlign: "center" }}>
        <h2
          style={{
            marginBottom: "20px",
            fontSize: "24px",
            fontWeight: "bold",
            color: "var(--text)",
          }}
        >
          Login
        </h2>

        {/* Email/Password Form */}
        <form
            style={{ display: "flex", flexDirection: "column" }}
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: 12,
              margin: "10px 0",
              border: "1px solid rgba(2,6,23,0.12)",
              background: "#fff",
              color: "#0f172a",
              borderRadius: 10,
              fontSize: 14,
              outline: "none",
              transition: "box-shadow .2s ease",
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: 12,
              margin: "10px 0",
              border: "1px solid rgba(2,6,23,0.12)",
              background: "#fff",
              color: "#0f172a",
              borderRadius: 10,
              fontSize: 14,
              outline: "none",
              transition: "box-shadow .2s ease",
            }}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              background: "linear-gradient(135deg, var(--brand), var(--brand-600))",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "transform .1s ease, background .2s ease",
            }}
          >
            Login
          </button>
        </form>

        <p style={{ margin: "15px 0", fontWeight: "bold", color: "var(--muted)" }}>
          OR
        </p>

        {/* Google Login Button */}
        <div
          id="googleSignInDiv"
          style={{ display: "flex", justifyContent: "center" }}
        ></div>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          Don’t have an account?{" "}
          <a href="/signup" className="nav-link" style={{ color: "var(--brand)", fontWeight: 700 }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
