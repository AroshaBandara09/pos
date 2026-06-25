"use client";

import React, { useState } from "react";

export default function CreateShopPage() {
  const [shopName, setShopName] = useState("");
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating shop with:", { shopName, province, district, address });
  };

  return (
    <div style={styles.pageBackground}>
      {/* Import Montserrat font, clear bold states, configure focus ring and mobile viewport behaviors */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 400; /* Standard regular weight */
        }
        
        .input-field {
          transition: all 0.2s ease;
          appearance: none; /* Clear native styling on select elements */
        }
        
        .input-field:focus {
          border-color: #5ca367 !important;
          box-shadow: 0 0 0 4px rgba(92, 163, 103, 0.12) !important;
        }

        .btn-create {
          transition: background-color 0.2s ease, transform 0.1s ease;
        }

        .btn-create:hover {
          background-color: #222222 !important;
        }

        .btn-create:active {
          transform: scale(0.98);
        }

        @media (max-width: 968px) {
          body, html {
            height: auto !important;
            overflow: auto !important;
          }
          .page-bg {
            height: auto !important;
            min-height: 100vh !important;
            overflow: auto !important;
            padding: 32px 16px !important;
          }
          .main-card {
            flex-direction: column !important;
            max-width: 480px !important;
            height: auto !important;
            padding: 24px !important;
            gap: 24px !important;
          }
          .right-panel {
            display: none !important; /* Hide visual panel on mobile to save space */
          }
          .left-panel {
            padding: 0 !important;
          }
        }
      `}</style>

      {/* Main Curved White Container Card */}
      <div className="main-card" style={styles.mainCard}>
        
        {/* Left Side: Create Shop Form */}
        <div className="left-panel" style={styles.leftPanel}>
          <div style={styles.header}>
            <h1 style={styles.title}>Create your shop</h1>
            <p style={styles.subtitle}>
              Set up your retail details to start managing inventory, transactions, and sales with{" "}
              <span style={{ color: "#111111", fontWeight: 500 }}>lokalens</span>.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Shop Name Input */}
            <div style={styles.inputContainer}>
              <input
                type="text"
                className="input-field"
                placeholder="Shop Name"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            {/* Province Selection */}
            <div style={{ ...styles.inputContainer, position: "relative" }}>
              <select
                className="input-field"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                style={styles.selectInput}
                required
              >
                <option value="" disabled>Select Province</option>
                <option value="Western">Western</option>
                <option value="Central">Central</option>
                <option value="Southern">Southern</option>
                <option value="Northern">Northern</option>
                <option value="Eastern">Eastern</option>
              </select>
              <div style={styles.dropdownArrow}>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M1 1L6 6L11 1" stroke="#666666" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* District Selection */}
            <div style={{ ...styles.inputContainer, position: "relative" }}>
              <select
                className="input-field"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                style={styles.selectInput}
                required
              >
                <option value="" disabled>Select District</option>
                <option value="Colombo">Colombo</option>
                <option value="Gampaha">Gampaha</option>
                <option value="Kalutara">Kalutara</option>
                <option value="Kandy">Kandy</option>
                <option value="Galle">Galle</option>
              </select>
              <div style={styles.dropdownArrow}>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M1 1L6 6L11 1" stroke="#666666" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* Physical Address Input */}
            <div style={styles.inputContainer}>
              <input
                type="text"
                className="input-field"
                placeholder="Physical Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <button type="submit" className="btn-create" style={styles.createButton}>
              Create Shop
            </button>
          </form>
        </div>

        {/* Right Side: Visual & Branding Panel (Full-Bleed Image) */}
        <div className="right-panel" style={styles.rightPanel}>
          {/* Main Visual Image Tag */}
          <img 
            src="https://cdn.dribbble.com/userupload/4165827/file/original-4a3c87e8cc8ac61ad07aec199f10ff78.png?resize=1024x709&vertical=center" // Custom business/shop launching illustration
            alt="Lokalens store launch illustration" 
            style={styles.mainImage}
          />

          {/* Soft dark-gradient overlay to protect white text readability */}
          <div style={styles.gradientOverlay} />

          {/* Overlaid Branding Copy Sentence */}
          <div style={styles.brandingTextContainer}>
            <h2 style={styles.brandingTitle}>
              Make your work easier and organized with <span style={{ color: "#ffffff", fontWeight: 500 }}>lokalens</span>
            </h2>
          </div>
        </div>

      </div>
    </div>
  );
}

// Fixed-height, no-scroll styling definitions
const styles: { [key: string]: React.CSSProperties } = {
  pageBackground: {
    display: "flex",
    height: "100vh", // Lock background to standard screen height on desktop
    width: "100%",
    backgroundColor: "#f3f6f5",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    boxSizing: "border-box",
    overflow: "hidden", // Prevent document scrolling
  },
  mainCard: {
    display: "flex",
    width: "100%",
    maxWidth: "1024px",
    height: "min(90vh, 700px)", // Limit layout card height so it fits laptop screens [1]
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "16px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)",
    gap: "36px",
    boxSizing: "border-box",
  },
  leftPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "20px 24px 20px 40px", // Balances the spacing on the left side
    boxSizing: "border-box",
  },
  header: {
    marginBottom: "28px",
  },
  title: {
    fontSize: "30px", // Scaled down title sizing slightly
    fontWeight: 500, // Medium header weight (Not bold)
    color: "#000000",
    marginBottom: "12px",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "14px",
    fontWeight: 300, // Light weight
    color: "#666666",
    lineHeight: "1.6",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px", // Balanced spacing to comfortably fit within fixed height
  },
  inputContainer: {
    width: "100%",
  },
  input: {
    width: "100%",
    height: "50px", // Balanced 50px input height
    padding: "0 20px",
    fontSize: "14px",
    fontWeight: 400,
    color: "#000000",
    border: "1.5px solid #e2e8f0",
    borderRadius: "25px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
  },
  selectInput: {
    width: "100%",
    height: "50px",
    padding: "0 40px 0 20px",
    fontSize: "14px",
    fontWeight: 400,
    color: "#000000",
    border: "1.5px solid #e2e8f0",
    borderRadius: "25px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  },
  dropdownArrow: {
    position: "absolute",
    right: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  createButton: {
    width: "100%",
    height: "50px",
    backgroundColor: "#000000",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 500,
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    marginTop: "16px",
  },
  rightPanel: {
    flex: 1.1,
    backgroundColor: "#f4f9f4", // Fallback background color if image is loading
    borderRadius: "20px",
    position: "relative",
    overflow: "hidden",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  mainImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover", // Stretches to fill container [1]
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "50%", // Covers bottom portion to give text clear contrast
    background: "linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 100%)",
    zIndex: 2,
    pointerEvents: "none",
  },
  brandingTextContainer: {
    width: "100%",
    textAlign: "center",
    padding: "0 24px",
    marginBottom: "36px",
    zIndex: 3,
  },
  brandingTitle: {
    fontSize: "20px",
    fontWeight: 400, // Light/Regular Montserrat font weight
    color: "#ffffff", // White for clear readability against the dark gradient
    lineHeight: "1.5",
  },
};