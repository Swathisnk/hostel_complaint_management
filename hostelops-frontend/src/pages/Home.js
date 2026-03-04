import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
      color: "#fff",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>Welcome to HostelOps</h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "40px" }}>
        Your Hostel Complaint & Maintenance Management System
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link 
          to="/register"
          style={{
            textDecoration: "none",
            padding: "15px 30px",
            borderRadius: "8px",
            backgroundColor: "#ff6b6b",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            transition: "0.3s"
          }}
          onMouseEnter={e => e.target.style.backgroundColor = "#ff4c4c"}
          onMouseLeave={e => e.target.style.backgroundColor = "#ff6b6b"}
        >
          Register
        </Link>

        <Link 
          to="/login"
          style={{
            textDecoration: "none",
            padding: "15px 30px",
            borderRadius: "8px",
            backgroundColor: "#1dd1a1",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            transition: "0.3s"
          }}
          onMouseEnter={e => e.target.style.backgroundColor = "#10ac84"}
          onMouseLeave={e => e.target.style.backgroundColor = "#1dd1a1"}
        >
          Login
        </Link>
      </div>

      <div style={{ marginTop: "50px", fontSize: "0.9rem", color: "#f0f0f0" }}>
        <p>Manage hostel complaints easily. Track statuses. Admin oversight.</p>
      </div>
    </div>
  );
}