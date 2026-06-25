"use client";

import React, { useState } from "react";

export default function VerifyPage() {
  const [otp, setOtp] = useState(["", "", "", ""]);

  const handleChange = (value: string, index: number) => {
    // Only allow numbers
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    // Keep only the last character entered
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-advance focus to the next input field
    if (value !== "" && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Return focus to the previous input field on Backspace if current field is empty
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otp.join("");
    console.log("Verifying code:", enteredCode);
  };

  return (
    <div style={styles.pageBackground}>
      {/* Import Montserrat font, clear bold states, and configure focus ring behaviors */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 400; /* Standard regular weight */
        }
        
        .otp-input {
          transition: all 0.2s ease;
        }
        
        .otp-input:focus {
          border-color: #5ca367 !important;
          box-shadow: 0 0 0 4px rgba(92, 163, 103, 0.12) !important;
        }

        .btn-verify {
          transition: background-color 0.2s ease, transform 0.1s ease;
        }

        .btn-verify:hover {
          background-color: #222222 !important;
        }

        .btn-verify:active {
          transform: scale(0.98);
        }

        .link-hover:hover {
          text-decoration: underline !important;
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
          .left-panel {
            display: none !important; /* Hide visual panel on mobile to save space */
          }
          .right-panel {
            padding: 0 !important;
          }
        }
      `}</style>

      {/* Main Curved White Container Card */}
      <div className="main-card" style={styles.mainCard}>
        
        {/* Left Side: Visual & Branding Panel (Full-Bleed Image) */}
        <div className="left-panel" style={styles.leftPanel}>
          {/* Main Visual Image Tag */}
          <img 
            src="https://cdn.dribbble.com/userupload/4165827/file/original-4a3c87e8cc8ac61ad07aec199f10ff78.png?resize=1024x709&vertical=center" // Custom security illustration for OTP
            alt="Lokalens security illustration" 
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

        {/* Right Side: Verification Form */}
        <div className="right-panel" style={styles.rightPanel}>
          <div style={styles.header}>
            <h1 style={styles.title}>Enter verification code</h1>
            <p style={styles.subtitle}>
              We have sent a secure code to your email. Please look at your inbox and enter the code below.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Interactive 4-Digit Row */}
            <div style={styles.otpRow}>
              {otp.map((data, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  className="otp-input"
                  style={styles.otpField}
                  value={data}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  required
                  autoFocus={index === 0}
                />
              ))}
            </div>

            <button type="submit" className="btn-verify" style={styles.verifyButton}>
              Verify Code
            </button>
          </form>

          {/* Redirection/Resend Footer */}
          <div style={styles.resendRedirectFooter}>
            Didn't receive the code? <a href="#resend" className="link-hover" style={styles.resendLink}>Resend code</a>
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
    height: "min(90vh, 700px)", // Limit layout card height so it fits laptop screens
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "16px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)",
    gap: "36px",
    boxSizing: "border-box",
  },
  leftPanel: {
    flex: 1.1,
    backgroundColor: "#f4f9f4",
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
    objectFit: "cover",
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
    height: "50%",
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
    fontWeight: 400,
    color: "#ffffff",
    lineHeight: "1.5",
  },
  rightPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "20px 40px 20px 20px", // Form panel layout spacing
    boxSizing: "border-box",
  },
  header: {
    marginBottom: "32px",
  },
  title: {
    fontSize: "30px",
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
    gap: "24px",
    marginBottom: "40px",
  },
  otpRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
  },
  otpField: {
    width: "60px",
    height: "60px",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: 400,
    color: "#000000",
    border: "1.5px solid #e2e8f0",
    borderRadius: "16px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
  },
  verifyButton: {
    width: "100%",
    height: "50px",
    backgroundColor: "#000000",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 500,
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
  },
  resendRedirectFooter: {
    textAlign: "center",
    fontSize: "13px",
    color: "#64748b",
    fontWeight: 300,
  },
  resendLink: {
    color: "#5ca367",
    fontWeight: 500,
    textDecoration: "none",
  },
};