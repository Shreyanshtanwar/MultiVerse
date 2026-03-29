import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";

const navLinks = [
  { label: "Anime",   to: "/" },
  { label: "Marvel",  to: "/marvel" },
  { label: "DC",      to: "/dc" },
  { label: "Compare", to: "/compare" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [hoveredPath, setHoveredPath] = useState(null);
  const isMobile = useIsMobile();
  const activeStylesByPath = {
    "/": {
      background: "linear-gradient(135deg,#f5a623,#f7c84a)",
      color: "#04040f",
      boxShadow: "0 0 20px rgba(245,166,35,0.45)",
    },
    "/marvel": {
      background: "linear-gradient(135deg,#ef4444,#f87171)",
      color: "#fff7f7",
      boxShadow: "0 0 20px rgba(239,68,68,0.45)",
    },
    "/dc": {
      background: "linear-gradient(135deg,#3b82f6,#60a5fa)",
      color: "#f7fbff",
      boxShadow: "0 0 20px rgba(59,130,246,0.45)",
    },
    "/compare": {
      background: "linear-gradient(135deg,#00d4ff,#67e8f9)",
      color: "#032530",
      boxShadow: "0 0 20px rgba(0,212,255,0.38)",
    },
  };

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexDirection: isMobile ? "column" : "row",
      padding: isMobile ? "10px 14px" : "0 48px",
      minHeight: 68,
      background: "rgba(4,4,15,0.88)",
      backdropFilter: "blur(22px)",
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      gap: isMobile ? 8 : 0,
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", alignSelf: isMobile ? "center" : "auto" }}>
        <img
          src="/Gemini_Generated_Image_x3ewdvx3ewdvx3ew.png"
          alt="MultiVerse logo"
          style={{
            width: 38,
            height: 38,
            objectFit: "contain",
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.03)",
            boxShadow: "0 0 18px rgba(245,166,35,0.25)",
            animation: "pulseGlow 2.5s ease-in-out infinite",
          }}
        />
        <span style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "1.25rem", fontWeight: 900,
          letterSpacing: ".05em", color: "#f0f0ff",
        }}>MultiVerse</span>
      </Link>

      {/* Links */}
      <div style={{ display: "flex", gap: isMobile ? 6 : 4, flexWrap: isMobile ? "wrap" : "nowrap", justifyContent: "center", width: isMobile ? "100%" : "auto" }}>
        {navLinks.map(({ label, to }) => {
          const isActive = pathname === to;
          const isHovered = hoveredPath === to;
          return (
            <Link
              key={to}
              to={to}
              onMouseEnter={() => setHoveredPath(to)}
              onMouseLeave={() => setHoveredPath(null)}
              style={{
                padding: isMobile ? "7px 12px" : "8px 20px",
                fontFamily: "'Rajdhani', sans-serif",
                fontWeight: 700, fontSize: isMobile ? ".88rem" : "1rem",
                letterSpacing: ".08em", textTransform: "uppercase",
                borderRadius: 8, textDecoration: "none",
                transition: "all .25s",
                transform: isHovered && !isActive ? "translateY(-1px)" : "translateY(0)",
                ...(isActive ? {
                  ...(activeStylesByPath[to] || activeStylesByPath["/"]),
                } : isHovered ? {
                  background: "rgba(245,166,35,0.12)",
                  color: "#f0f0ff",
                  boxShadow: "0 0 18px rgba(245,166,35,0.18)",
                } : {
                  background: "transparent",
                  color: "#6b6b9a",
                }),
              }}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
