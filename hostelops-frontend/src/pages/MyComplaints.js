import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await API.get("/complaints/me", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching complaints");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Resolved":
        return "#28a745";
      case "In Progress":
        return "#ffc107";
      case "Rejected":
        return "#dc3545";
      default:
        return "#6c757d";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "#dc3545";
      case "Medium":
        return "#fd7e14";
      default:
        return "#17a2b8";
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>My Complaints</h2>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading complaints...</p>}

      {/* Empty State */}
      {!loading && complaints.length === 0 && (
        <div style={styles.emptyBox}>
          <h3>No complaints submitted yet</h3>
          <p>You haven’t raised any complaints.</p>
        </div>
      )}

      {/* Complaints List */}
      <div style={styles.grid}>
        {complaints.map((c) => (
          <div key={c._id} style={styles.card}>
            <h3 style={{ marginBottom: "10px" }}>{c.category}</h3>

            <p style={styles.description}>{c.description}</p>

            <div style={styles.row}>
              <span
                style={{
                  ...styles.badge,
                  backgroundColor: getPriorityColor(c.priority)
                }}
              >
                {c.priority} Priority
              </span>

              <span
                style={{
                  ...styles.badge,
                  backgroundColor: getStatusColor(c.status)
                }}
              >
                {c.status}
              </span>
            </div>

            <p style={styles.date}>
              Submitted on: {new Date(c.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px"
  },
  logoutBtn: {
    padding: "8px 16px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px"
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  },
  description: {
    color: "#555",
    marginBottom: "15px"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px"
  },
  badge: {
    padding: "5px 10px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px"
  },
  emptyBox: {
    backgroundColor: "white",
    padding: "40px",
    textAlign: "center",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  },
  date: {
    fontSize: "12px",
    color: "#888"
  }
};