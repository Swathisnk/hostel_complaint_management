import React, { useEffect, useState } from "react";
import API from "../api";

export default function AdminPage() {
  const [complaints, setComplaints] = useState([]);
  useEffect(() => {
  const role = localStorage.getItem("role");
  if (role !== "admin") {
    alert("Access denied");
    window.location.href = "/";
  }
}, []);

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/complaints", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (err) {
      alert("Error fetching complaints");
    }
  };

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      alert("Access Denied");
      window.location.href = "/";
    }
    fetchComplaints();
  }, []);

  const handleUpdate = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await API.put(`/complaints/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchComplaints(); // refresh list
    } catch (err) {
      alert("Error updating status");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Dashboard</h2>

      {complaints.map((c) => (
        <div
          key={c._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            backgroundColor: "#f9f9f9"
          }}
        >
          <h4>{c.category}</h4>
          <p>{c.description}</p>
          <p><strong>Priority:</strong> {c.priority}</p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color:
                  c.status === "Resolved"
                    ? "green"
                    : c.status === "In Progress"
                    ? "orange"
                    : c.status === "Rejected"
                    ? "red"
                    : "gray"
              }}
            >
              {c.status}
            </span>
          </p>

          <div style={{ marginTop: "10px" }}>
            <button onClick={() => handleUpdate(c._id, "In Progress")}>
              Mark In Progress
            </button>{" "}
            <button onClick={() => handleUpdate(c._id, "Resolved")}>
              Mark Resolved
            </button>{" "}
            <button onClick={() => handleUpdate(c._id, "Rejected")}>
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}