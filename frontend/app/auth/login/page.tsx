"use client";

import React, { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Logging in with:", { username, password });
  };

  return (
    <div style={styles.pageBackground}>
      {/* Import Montserrat font, clear all bold states, and configure focus rings */}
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
        }
        
        .input-field:focus {
          border-color: #5ca367 !important;
          box-shadow: 0 0 0 4px rgba(92, 163, 103, 0.12) !important;
        }

        .btn-login {
          transition: background-color 0.2s ease, transform 0.1s ease;
        }

        .btn-login:hover {
          background-color: #222222 !important;
        }

        .btn-login:active {
          transform: scale(0.98);
        }

        .social-btn {
          transition: transform 0.2s ease, background-color 0.2s ease;
        }

        .social-btn:hover {
          transform: translateY(-2px);
          background-color: #1a1a1a !important;
        }

        .link-hover:hover {
          text-decoration: underline !important;
        }

        @media (max-width: 968px) {
          .main-card {
            flex-direction: column !important;
            max-width: 480px !important;
            padding: 24px !important;
            gap: 24px !important;
          }
          .right-panel {
            display: none !important; /* Hide visual panel on mobile */
          }
          .left-panel {
            padding: 0 !important;
          }
        }
      `}</style>

      {/* Main Curved White Container Card */}
      <div className="main-card" style={styles.mainCard}>
        
        {/* Left Side: Login Form */}
        <div className="left-panel" style={styles.leftPanel}>
          <div style={styles.header}>
            <h1 style={styles.title}>Welcome back!</h1>
            <p style={styles.subtitle}>
              Simplify your workflow and boost your productivity with{" "}
              <span style={{ color: "#111111", fontWeight: 500 }}>lokalens</span>. Get started for free.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputContainer}>
              <input
                type="text"
                className="input-field"
                placeholder="Username or Email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <div style={{ ...styles.inputContainer, position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                className="input-field"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  /* Eye Off Icon */
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="#777777" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  /* Eye Icon */
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="#777777" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            <div style={styles.forgotContainer}>
              <a href="#forgot" className="link-hover" style={styles.forgotLink}>Forgot Password?</a>
            </div>

            <button type="submit" className="btn-login" style={styles.loginButton}>
              Login
            </button>
          </form>

          {/* Divider */}
          <div style={styles.dividerContainer}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>or continue with</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Social Logins */}
          <div style={styles.socialContainer}>
            <button className="social-btn" style={styles.socialButton} aria-label="Google Login">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 12.24 6.033 12.24 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.74-.08-1.3-.176-1.859H12.24z"/>
              </svg>
            </button>
            <button className="social-btn" style={styles.socialButton} aria-label="Apple Login">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94 1.07.08 2.15-.52 2.81-1.33z"/>
              </svg>
            </button>
            <button className="social-btn" style={styles.socialButton} aria-label="Facebook Login">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </button>
          </div>

          {/* Register Footer */}
          <div style={styles.registerFooter}>
            Not a member? <a href="#register" className="link-hover" style={styles.registerLink}>Register now</a>
          </div>
        </div>

        {/* Right Side: Visual & Branding Panel (Now Full-Bleed Image) */}
        <div className="right-panel" style={styles.rightPanel}>
          {/* Main Visual Image Tag (Stretches completely over the green area) */}
          <img 
            src="https://cdn.dribbble.com/userupload/4165827/file/original-4a3c87e8cc8ac61ad07aec199f10ff78.png?resize=1024x709&vertical=center" // Replace this URL with your actual image path!
            alt="Lokalens POS layout illustration" 
            style={styles.mainImage}
          />

          {/* Soft dark-gradient overlay to protect the readability of white text */}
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

// Inline styles (without using bold weights)
const styles: { [key: string]: React.CSSProperties } = {
  pageBackground: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#f3f6f5",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 24px",
    boxSizing: "border-box",
  },
  mainCard: {
    display: "flex",
    width: "100%",
    maxWidth: "1024px",
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "20px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)",
    gap: "36px",
    boxSizing: "border-box",
  },
  leftPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "40px 20px 40px 40px",
    boxSizing: "border-box",
  },
  header: {
    marginBottom: "32px",
  },
  title: {
    fontSize: "36px",
    fontWeight: 500, // Medium weight for header
    color: "#000000",
    marginBottom: "12px",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "15px",
    fontWeight: 300, // Light weight
    color: "#666666",
    lineHeight: "1.6",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  inputContainer: {
    width: "100%",
  },
  input: {
    width: "100%",
    height: "54px",
    padding: "0 24px",
    fontSize: "15px",
    fontWeight: 400,
    color: "#000000",
    border: "1.5px solid #e2e8f0",
    borderRadius: "27px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
  },
  eyeButton: {
    position: "absolute",
    right: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
  },
  forgotContainer: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "2px",
  },
  forgotLink: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#000000",
    textDecoration: "none",
  },
  loginButton: {
    width: "100%",
    height: "54px",
    backgroundColor: "#000000",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 500,
    border: "none",
    borderRadius: "27px",
    cursor: "pointer",
    marginTop: "12px",
  },
  dividerContainer: {
    display: "flex",
    alignItems: "center",
    margin: "32px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    backgroundColor: "#e2e8f0",
  },
  dividerText: {
    fontSize: "13px",
    color: "#94a3b8",
    padding: "0 16px",
    fontWeight: 300,
  },
  socialContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    marginBottom: "40px",
  },
  socialButton: {
    width: "54px",
    height: "54px",
    borderRadius: "50%",
    backgroundColor: "#000000",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
  registerFooter: {
    textAlign: "center",
    fontSize: "14px",
    color: "#64748b",
    fontWeight: 300,
  },
  registerLink: {
    color: "#5ca367",
    fontWeight: 500,
    textDecoration: "none",
  },
  rightPanel: {
    flex: 1.1,
    backgroundColor: "#f4f9f4", // Fallback background color if image is loading
    borderRadius: "24px",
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
    objectFit: "cover", // Forces the image to seamlessly fill the green area [1]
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
    marginBottom: "40px",
    zIndex: 3,
  },
  brandingTitle: {
    fontSize: "22px",
    fontWeight: 400, // Light/Regular Montserrat font weight
    color: "#ffffff", // Changed to white for clear readability against the dark gradient
    lineHeight: "1.5",
  },
};