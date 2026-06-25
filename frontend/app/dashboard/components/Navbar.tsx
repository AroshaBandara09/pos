"use client";

import React from "react";

export default function Navbar() {
  return (
    <header style={styles.header}>
      {/* Search Bar / Panel Title */}
      <div>
        <h2 style={styles.title}>Register Terminal #01</h2>
        <p style={styles.subtitle}>Colombo Branch</p>
      </div>

      {/* Right Actions Info */}
      <div style={styles.actions}>
        <div style={styles.statusIndicator}>
          <span style={styles.statusDot} />
          <span style={styles.statusText}>System Online</span>
        </div>
        <div style={styles.divider} />
        <span style={styles.dateText}>
          {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
        </span>
      </div>
    </header>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    height: "70px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#1e293b",
  },
  subtitle: {
    fontSize: "11px",
    color: "#94a3b8",
    marginTop: "2px",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  statusIndicator: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "#f0fdf4",
    padding: "6px 12px",
    borderRadius: "20px",
  },
  statusDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#22c55e",
  },
  statusText: {
    fontSize: "12px",
    color: "#15803d",
    fontWeight: 500,
  },
  divider: {
    width: "1px",
    height: "20px",
    backgroundColor: "#e2e8f0",
  },
  dateText: {
    fontSize: "13px",
    color: "#64748b",
  },
};