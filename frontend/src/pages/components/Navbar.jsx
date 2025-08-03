import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const Navbar = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setRole(decoded.role);   // 'user' or 'admin'
        setEmail(decoded.email);
      } catch (err) {
        setRole(null);
        setEmail(null);
      }
    } else {
      setRole(null);
      setEmail(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setRole(null);
    setEmail(null);
    navigate("/login");
    window.location.reload(); // refresh navbar
  };

  const navStyle = {
    backgroundColor: "blue",
    color: "white",
    padding: "16px 24px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const logoStyle = {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#06b6d4",
    userSelect: "none",
  };

  const linksContainerStyle = {
    display: "flex",
    gap: "24px",
    fontSize: "0.875rem",
    fontWeight: "500",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    transition: "color 0.3s ease",
  };

  const buttonStyle = {
    fontSize: "1rem",
    background: "none",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontWeight: "500",
  };

  return (
    <nav style={navStyle}>
      <h1 style={logoStyle}> 🧐TraceIT</h1>

      <div style={linksContainerStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/ContactUs" style={linkStyle}>Contact Us</Link>
        <Link to="/Features" style={linkStyle}>Features</Link>
        <Link to="/AboutUs" style={linkStyle}>About</Link>

        {/* 🔐 Role-Based Links */}
        {role === "user" && (
          <Link to="/homepage" style={linkStyle}>Homepage</Link>
        )}
        {role === "admin" && (
          <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        )}

        {/* ✅ Auth Links */}
        {!role ? (
          <Link to="/Login" style={linkStyle}>Login</Link>
        ) : (
          <>
            <span style={{ fontSize: "0.875rem" }}>👤 {email}</span>
            <button onClick={handleLogout} style={buttonStyle}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
