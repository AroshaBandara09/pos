"use client";

import React, { useState } from "react";

export default function SettingsPage() {
  // Theme state
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Shop Details state
  const [shopName, setShopName] = useState("FreshMart Supermarket");
  const [shopAddress, setShopAddress] = useState("128, Galle Road, Colombo 03, Sri Lanka");
  const [contactNumber, setContactNumber] = useState("+94 11 234 5678");
  const [businessReg, setBusinessReg] = useState("BRN-PV2026-987");

  // Terminal preferences
  const [terminalId, setTerminalId] = useState("Terminal #01");
  const [autoPrint, setAutoPrint] = useState(true);
  const [currencySymbol, setCurrencySymbol] = useState("LKR");

  // Notification status
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <div style={styles.page}>
      <style>{`
        .btn-primary {
          transition: background-color 0.15s ease;
        }
        .btn-primary:hover {
          background-color: #4b8954 !important;
        }
        .theme-card {
          transition: border-color 0.15s ease, background-color 0.15s ease;
        }
        .theme-card:hover {
          border-color: #5ca367 !important;
        }
        .input-field {
          transition: border-color 0.15s ease;
        }
        .input-field:focus {
          border-color: #5ca367 !important;
        }
      `}</style>

      {/* Header Panel */}
      <div style={styles.headerRow}>
        <div>
          <h2 style={styles.heading}>Settings</h2>
          <p style={styles.subheading}>Manage your grocery store profile, terminal hardware, and preferences</p>
        </div>
      </div>

      {saveSuccess && (
        <div style={styles.successToast}>
          <span>✓</span> Settings saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} style={styles.settingsGrid}>
        {/* LEFT COLUMN: Profile & Shop Details */}
        <div style={styles.leftCol}>
          <div style={styles.settingsCard}>
            <h3 style={styles.cardTitle}>Shop Profile</h3>
            <p style={styles.cardSubtitle}>Configure your general store details which print on customer receipts.</p>

            <div style={styles.formGroup}>
              <label style={styles.label}>Shop Name</label>
              <input
                type="text"
                className="input-field"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                style={styles.input}
                placeholder="e.g. FreshMart Supermarket"
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Shop Address</label>
              <textarea
                className="input-field"
                value={shopAddress}
                onChange={(e) => setShopAddress(e.target.value)}
                style={styles.textarea}
                placeholder="Shop location address..."
                rows={3}
                required
              />
            </div>

            <div style={styles.formGroupRow}>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Contact Phone Number</label>
                <input
                  type="text"
                  className="input-field"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  style={styles.input}
                  placeholder="+94 XX XXX XXXX"
                  required
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Business Reg Number (BRN)</label>
                <input
                  type="text"
                  className="input-field"
                  value={businessReg}
                  onChange={(e) => setBusinessReg(e.target.value)}
                  style={styles.input}
                  placeholder="PV-XXXXXX"
                  required
                />
              </div>
            </div>
          </div>

          <div style={styles.settingsCard}>
            <h3 style={styles.cardTitle}>Register & Hardware</h3>
            <p style={styles.cardSubtitle}>Terminal-specific configurations and system rules.</p>

            <div style={styles.formGroupRow}>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Terminal Assigned ID</label>
                <input
                  type="text"
                  className="input-field"
                  value={terminalId}
                  onChange={(e) => setTerminalId(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Default Currency Symbol</label>
                <select
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                  style={styles.select}
                >
                  <option value="LKR">Sri Lankan Rupee (LKR)</option>
                  <option value="USD">US Dollar ($)</option>
                  <option value="EUR">Euro (€)</option>
                </select>
              </div>
            </div>

            <div style={styles.toggleRow}>
              <div>
                <label style={{ ...styles.label, margin: 0, fontWeight: 500 }}>Auto-print receipt on checkout</label>
                <p style={styles.toggleHelpText}>Trigger digital or paper slip automatically upon finalizing transaction.</p>
              </div>
              <input
                type="checkbox"
                checked={autoPrint}
                onChange={(e) => setAutoPrint(e.target.checked)}
                style={styles.checkbox}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Appearance & Themes */}
        <div style={styles.rightCol}>
          <div style={styles.settingsCard}>
            <h3 style={styles.cardTitle}>Appearance</h3>
            <p style={styles.cardSubtitle}>Choose your preferred layout theme for the POS interface.</p>

            <div style={styles.themesContainer}>
              {/* Light Theme Option */}
              <div
                onClick={() => setTheme("light")}
                className="theme-card"
                style={{
                  ...styles.themeCard,
                  borderColor: theme === "light" ? "#5ca367" : "#e2e8f0",
                  backgroundColor: theme === "light" ? "#fcfdfe" : "#ffffff",
                }}
              >
                <div style={styles.themeVisualLight}>
                  <div style={styles.visualSidebarLight} />
                  <div style={styles.visualMainLight} />
                </div>
                <div style={styles.themeDetails}>
                  <span style={styles.themeName}>Light Theme</span>
                  <span style={styles.themeDesc}>Soft hues optimized for daytime retail environments.</span>
                </div>
              </div>

              {/* Dark Theme Option */}
              <div
                onClick={() => setTheme("dark")}
                className="theme-card"
                style={{
                  ...styles.themeCard,
                  borderColor: theme === "dark" ? "#5ca367" : "#e2e8f0",
                  backgroundColor: theme === "dark" ? "#1e293b" : "#ffffff",
                }}
              >
                <div style={styles.themeVisualDark}>
                  <div style={styles.visualSidebarDark} />
                  <div style={styles.visualMainDark} />
                </div>
                <div style={styles.themeDetails}>
                  <span style={{ ...styles.themeName, color: theme === "dark" ? "#ffffff" : "#1e293b" }}>
                    Dark Theme
                  </span>
                  <span style={{ ...styles.themeDesc, color: theme === "dark" ? "#94a3b8" : "#64748b" }}>
                    Optimized to minimize eye fatigue during night shifts.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.actionSection}>
            <button type="submit" className="btn-primary" style={styles.saveBtn}>
              Save All Settings
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    padding: "32px 40px",
    backgroundColor: "#fcfdfe",
    minHeight: "100vh",
    boxSizing: "border-box",
  },
  headerRow: {
    marginBottom: "28px",
  },
  heading: {
    fontSize: "22px",
    fontWeight: 500,
    color: "#1e293b",
    margin: 0,
  },
  subheading: {
    fontSize: "13px",
    color: "#64748b",
    margin: "4px 0 0",
  },
  successToast: {
    backgroundColor: "#e8f5e9",
    border: "1.5px solid #5ca367",
    color: "#1f7a3f",
    padding: "12px 20px",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: 500,
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  settingsGrid: {
    display: "flex",
    gap: "28px",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
  leftCol: {
    flex: 1.5,
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    minWidth: "320px",
  },
  rightCol: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    minWidth: "320px",
  },
  settingsCard: {
    backgroundColor: "#ffffff",
    border: "1.5px solid #e2e8f0",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
    boxSizing: "border-box",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#1e293b",
    margin: "0 0 4px 0",
  },
  cardSubtitle: {
    fontSize: "12px",
    color: "#64748b",
    margin: "0 0 20px 0",
  },
  formGroup: {
    marginBottom: "16px",
  },
  formGroupRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "16px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    color: "#475569",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    height: "42px",
    padding: "0 14px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    backgroundColor: "#ffffff",
    color: "#1e293b",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "12px 14px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    backgroundColor: "#ffffff",
    color: "#1e293b",
    fontFamily: "inherit",
    boxSizing: "border-box",
    resize: "vertical",
  },
  select: {
    width: "100%",
    height: "42px",
    padding: "0 14px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    backgroundColor: "#ffffff",
    color: "#1e293b",
    cursor: "pointer",
    boxSizing: "border-box",
  },
  toggleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: "16px",
    borderTop: "1px solid #f1f5f9",
    marginTop: "20px",
  },
  toggleHelpText: {
    fontSize: "11px",
    color: "#64748b",
    margin: "2px 0 0 0",
  },
  checkbox: {
    width: "44px",
    height: "22px",
    accentColor: "#5ca367",
    cursor: "pointer",
  },
  themesContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  themeCard: {
    border: "1.5px solid #e2e8f0",
    borderRadius: "16px",
    padding: "16px",
    display: "flex",
    gap: "16px",
    alignItems: "center",
    cursor: "pointer",
    boxSizing: "border-box",
  },
  themeVisualLight: {
    width: "80px",
    height: "56px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    backgroundColor: "#f8fafc",
    display: "flex",
    overflow: "hidden",
  },
  visualSidebarLight: {
    width: "24px",
    height: "100%",
    backgroundColor: "#ffffff",
    borderRight: "1px solid #e2e8f0",
  },
  visualMainLight: {
    flex: 1,
    height: "100%",
    backgroundColor: "#fcfdfe",
  },
  themeVisualDark: {
    width: "80px",
    height: "56px",
    borderRadius: "8px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    display: "flex",
    overflow: "hidden",
  },
  visualSidebarDark: {
    width: "24px",
    height: "100%",
    backgroundColor: "#1e293b",
    borderRight: "1px solid #475569",
  },
  visualMainDark: {
    flex: 1,
    height: "100%",
    backgroundColor: "#0f172a",
  },
  themeDetails: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  themeName: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#1e293b",
  },
  themeDesc: {
    fontSize: "11px",
    color: "#64748b",
    marginTop: "2px",
  },
  actionSection: {
    display: "flex",
    justifyContent: "flex-end",
  },
  saveBtn: {
    width: "100%",
    height: "46px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#ffffff",
    backgroundColor: "#5ca367",
    border: "none",
    borderRadius: "23px",
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(92, 163, 103, 0.2)",
  },
};