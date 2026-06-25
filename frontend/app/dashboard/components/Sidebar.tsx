"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

interface ShopProfile {
  id: string;
  name: string;
  email: string;
  tagline: string;
  avatarColor: string;
  initials: string;
}

export default function Sidebar() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Active profile matching the wireframe diagram
  const [activeProfile, setActiveProfile] = useState<ShopProfile>({
    id: "active",
    name: "user name",
    email: "example@gmail.com",
    tagline: "LokaPos Lite",
    avatarColor: "#e8f5e9",
    initials: "U",
  });

  // Other store/shop profiles from the wireframe
  const [otherProfiles, setOtherProfiles] = useState<ShopProfile[]>([
    {
      id: "p1",
      name: "user name 1",
      email: "user1@gmail.com",
      tagline: "LokaPos Lite",
      avatarColor: "#ffebee",
      initials: "1",
    },
    {
      id: "p2",
      name: "user name 2",
      email: "user2@gmail.com",
      tagline: "LokaPos Lite",
      avatarColor: "#fffde7",
      initials: "2",
    },
    {
      id: "p3",
      name: "user name 3",
      email: "user3@gmail.com",
      tagline: "LokaPos Lite",
      avatarColor: "#e3f2fd",
      initials: "3",
    },
  ]);

  const menuItems = [
    { name: "POS Screen", path: "/dashboard/pos-screen", icon: "🛒" },
    { name: "Products", path: "/dashboard/products", icon: "📦" },
    { name: "Transactions", path: "/dashboard/transactions", icon: "📄" },
    { name: "Settings", path: "/dashboard/settings", icon: "⚙️" },
  ];

  // Close pop-up when clicking outside the profile footer area
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsPopupOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Switches profiles when another item is clicked
  const handleSwitchProfile = (clickedProfile: ShopProfile) => {
    const previousActive = { ...activeProfile };
    setActiveProfile(clickedProfile);
    setOtherProfiles((prev) =>
      prev.map((p) => (p.id === clickedProfile.id ? previousActive : p))
    );
    setIsPopupOpen(false);
  };

  return (
    <div style={styles.sidebar}>
      <style>{`
        .nav-item {
          transition: background-color 0.15s ease, color 0.15s ease;
        }
        .nav-item:hover {
          background-color: #f8fafc;
          color: #5ca367 !important;
        }
        .footer-profile-container {
          transition: background-color 0.15s ease, border-color 0.15s ease;
        }
        .footer-profile-container:hover {
          background-color: #f8fafc;
          border-color: #cbd5e1 !important;
        }
        .profile-row-item {
          transition: background-color 0.15s ease;
        }
        .profile-row-item:hover {
          background-color: #f1f7f2;
        }
        .pop-outline-btn {
          transition: all 0.15s ease;
        }
        .pop-outline-btn:hover {
          background-color: #f8fafc;
          border-color: #94a3b8 !important;
          color: #1e293b !important;
        }
        .pop-logout-btn {
          transition: all 0.15s ease;
        }
        .pop-logout-btn:hover {
          background-color: #ffebee;
          border-color: #ef4444 !important;
          color: #ef4444 !important;
        }
      `}</style>

      <div>
        {/* Brand Header */}
        <div style={styles.brandContainer}>
          <span style={styles.brandText}>lokalens</span>
          <span style={styles.badge}>POS</span>
        </div>

        {/* Navigation Menu */}
        <nav style={styles.navMenu}>
          {menuItems.map((item) => {
            const isActive = pathname === item.path || (item.path === "/dashboard/pos-screen" && pathname.includes("pos-screen"));
            return (
              <a
                key={item.name}
                href={item.path}
                className="nav-item"
                style={{
                  ...styles.navItem,
                  backgroundColor: isActive ? "#f1f7f2" : "transparent",
                  color: isActive ? "#5ca367" : "#64748b",
                }}
              >
                <span style={styles.icon}>{item.icon}</span>
                <span style={{ fontWeight: isActive ? 500 : 400 }}>{item.name}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Interactive Footer Profile Box */}
      <div ref={containerRef} style={styles.footerWrapper}>
        
        {/* Floating Wireframe Pop-up */}
        {isPopupOpen && (
          <div style={styles.popUpCard}>
            {/* Main Active Account Info */}
            <div style={styles.mainAvatarSection}>
              <div style={{ ...styles.largeAvatar, backgroundColor: activeProfile.avatarColor }}>
                {activeProfile.initials}
              </div>
              <h4 style={styles.mainUserName}>{activeProfile.name}</h4>
              <p style={styles.mainEmail}>{activeProfile.email}</p>
            </div>

            <div style={styles.divider} />

            {/* Other Shop Profiles list */}
            <div style={styles.sectionHeader}>Other Shop Profiles</div>
            <div style={styles.profilesList}>
              {otherProfiles.map((profile) => (
                <div
                  key={profile.id}
                  onClick={() => handleSwitchProfile(profile)}
                  className="profile-row-item"
                  style={styles.profileRow}
                >
                  <div style={{ ...styles.smallAvatar, backgroundColor: profile.avatarColor }}>
                    {profile.initials}
                  </div>
                  <div style={styles.profileRowText}>
                    <span style={styles.profileRowName}>{profile.name}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.divider} />

            {/* Outlined Action Buttons */}
            <div style={styles.actionsContainer}>
              <button
                className="pop-outline-btn"
                onClick={() => alert("Add shop profile flow initiated")}
                style={styles.outlineBtn}
              >
                Add shop profile
              </button>
              <button
                className="pop-logout-btn"
                onClick={() => alert("Logging out...")}
                style={styles.outlineBtn}
              >
                Log Out
              </button>
            </div>
          </div>
        )}

        {/* Trigger Sidebar Bottom Box */}
        <div
          onClick={() => setIsPopupOpen(!isPopupOpen)}
          className="footer-profile-container"
          style={{
            ...styles.footerProfile,
            borderColor: isPopupOpen ? "#5ca367" : "#e2e8f0",
            backgroundColor: isPopupOpen ? "#f1f7f2" : "#ffffff",
          }}
        >
          <div style={{ ...styles.profileAvatar, backgroundColor: activeProfile.avatarColor }}>
            {activeProfile.initials}
          </div>
          <div style={styles.profileTextWrapper}>
            <p style={styles.profileName}>{activeProfile.name}</p>
            <p style={styles.profileRole}>{activeProfile.tagline}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
    width: "260px",
    backgroundColor: "#ffffff",
    borderRight: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "24px 16px",
    height: "100%",
    boxSizing: "border-box",
  },
  brandContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    paddingLeft: "8px",
    marginBottom: "36px",
  },
  brandText: {
    fontSize: "20px",
    fontWeight: 500,
    color: "#111111",
    letterSpacing: "-0.5px",
  },
  badge: {
    fontSize: "10px",
    fontWeight: 500,
    color: "#5ca367",
    backgroundColor: "#f1f7f2",
    padding: "3px 8px",
    borderRadius: "10px",
  },
  navMenu: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 14px",
    borderRadius: "12px",
    textDecoration: "none",
    fontSize: "14px",
  },
  icon: {
    fontSize: "16px",
  },
  footerWrapper: {
    position: "relative",
    width: "100%",
  },
  footerProfile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "14px",
    padding: "10px 14px",
    cursor: "pointer",
    boxSizing: "border-box",
    userSelect: "none",
  },
  profileAvatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    color: "#5ca367",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 600,
    border: "1px solid rgba(0,0,0,0.05)",
    flexShrink: 0,
  },
  profileTextWrapper: {
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  profileName: {
    fontSize: "13px",
    color: "#111111",
    fontWeight: 600,
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  profileRole: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: "2px 0 0 0",
  },
  popUpCard: {
    position: "absolute",
    bottom: "calc(100% + 12px)", // Renders beautifully directly above the bottom trigger box
    left: "0",
    width: "100%",
    backgroundColor: "#ffffff",
    border: "1.5px solid #e2e8f0",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0 12px 28px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.03)",
    zIndex: 1000,
    boxSizing: "border-box",
  },
  mainAvatarSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  largeAvatar: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: 600,
    color: "#1e293b",
    border: "1px solid rgba(0,0,0,0.05)",
    marginBottom: "10px",
  },
  mainUserName: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#1e293b",
    margin: "0 0 2px 0",
  },
  mainEmail: {
    fontSize: "12px",
    color: "#64748b",
    margin: 0,
  },
  divider: {
    height: "1px",
    backgroundColor: "#e2e8f0",
    margin: "12px 0",
  },
  sectionHeader: {
    fontSize: "10px",
    fontWeight: 600,
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "8px",
  },
  profilesList: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  profileRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "6px 8px",
    borderRadius: "10px",
    cursor: "pointer",
    boxSizing: "border-box",
  },
  smallAvatar: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    fontWeight: 600,
    color: "#1e293b",
    border: "1px solid rgba(0,0,0,0.05)",
    flexShrink: 0,
  },
  profileRowText: {
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  profileRowName: {
    fontSize: "12px",
    fontWeight: 500,
    color: "#1e293b",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  actionsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  outlineBtn: {
    width: "100%",
    height: "36px",
    backgroundColor: "transparent",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "12px",
    fontWeight: 500,
    color: "#475569",
    cursor: "pointer",
    boxSizing: "border-box",
  },
};