import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CharacterCard({ char, index = 0, onCompare, isSelected }) {
  const [hovered, setHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: 18, overflow: "hidden",
        background: "#0b0b1f",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)"}`,
        cursor: "pointer",
        transition: "transform .35s cubic-bezier(.4,0,.2,1), box-shadow .35s, border-color .35s",
        transform: hovered ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? "0 24px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)"
          : "0 4px 16px rgba(0,0,0,0.3)",
        animation: "fadeUp 0.5s cubic-bezier(.4,0,.2,1) both",
        animationDelay: `${index * 0.07}s`,
        outline: isSelected ? "2px solid #00d4ff" : "none",
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3, zIndex: 10,
        background: `linear-gradient(90deg,${char.barFrom},${char.barTo})`,
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left",
        transition: "transform .4s cubic-bezier(.4,0,.2,1)",
      }} />

      {/* Character image zone */}
      <div
        onClick={() => navigate(`/character/${char.id}`)}
        style={{
          height: 200, position: "relative", overflow: "hidden",
          background: `linear-gradient(135deg,${char.barFrom}33,${char.barTo}22)`,
          display: "grid", placeItems: "center",
        }}
      >
        {!imageError && char.image ? (
          <img
            src={char.image}
            alt={char.name}
            loading="lazy"
            onError={() => setImageError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              transform: hovered ? "scale(1.08)" : "scale(1)",
              transition: "transform .5s cubic-bezier(.4,0,.2,1)",
            }}
          />
        ) : (
          <span style={{
            fontSize: "5.5rem",
            filter: `drop-shadow(0 0 24px ${char.barFrom})`,
            transform: hovered ? "scale(1.12)" : "scale(1)",
            transition: "transform .5s cubic-bezier(.4,0,.2,1)",
            display: "block",
          }}>{char.emoji}</span>
        )}

        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top,rgba(11,11,31,0.92) 0%,rgba(11,11,31,0.28) 45%,rgba(11,11,31,0.08) 100%)",
        }} />

        {/* Series badge */}
        <div style={{
          position: "absolute", top: 12, right: 12,
          fontSize: ".7rem", fontWeight: 700, letterSpacing: ".08em",
          textTransform: "uppercase", padding: "4px 10px", borderRadius: 6,
          background: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(255,255,255,0.12)",
          backdropFilter: "blur(8px)",
          color: "#6b6b9a",
        }}>{char.series}</div>

        {/* Bottom fade */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top,#0b0b1f 0%,transparent 55%)",
        }} />
      </div>

      {/* Body */}
      <div style={{ padding: "16px 20px 20px" }}>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "1.5rem", letterSpacing: ".05em", color: "#f0f0ff",
        }}>{char.name}</div>
        <div style={{
          fontSize: ".8rem", color: "#6b6b9a",
          letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 14,
        }}>{char.series}</div>

        {/* Power bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            fontSize: ".75rem", fontWeight: 700, letterSpacing: ".06em",
            textTransform: "uppercase", color: "#f5a623", whiteSpace: "nowrap",
          }}>⚡ Power</span>
          <div style={{
            flex: 1, height: 6,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 99, overflow: "hidden",
          }}>
            <div style={{
              width: `${char.power}%`, height: "100%", borderRadius: 99,
              background: `linear-gradient(90deg,${char.barFrom},${char.barTo})`,
              boxShadow: `0 0 8px ${char.barFrom}`,
              animation: "barGrow 0.9s cubic-bezier(.4,0,.2,1) both",
              animationDelay: `${index * 0.07 + 0.1}s`,
            }} />
          </div>
          <span style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: ".78rem", fontWeight: 700,
            minWidth: 28, textAlign: "right", color: "#f0f0ff",
          }}>{char.power === 99 ? "???" : char.power}</span>
        </div>

        {/* Compare button */}
        {onCompare && (
          <button onClick={() => onCompare(char)} style={{
            marginTop: 14, width: "100%",
            padding: "9px 0",
            fontFamily: "'Rajdhani', sans-serif",
            fontWeight: 700, fontSize: ".85rem",
            letterSpacing: ".1em", textTransform: "uppercase",
            border: `1px solid ${isSelected ? "#00d4ff" : "rgba(255,255,255,0.1)"}`,
            borderRadius: 8, cursor: "pointer",
            background: isSelected ? "rgba(0,212,255,0.15)" : "transparent",
            color: isSelected ? "#00d4ff" : "#6b6b9a",
            transition: "all .25s",
          }}>
            {isSelected ? "✓ Selected" : "+ Compare"}
          </button>
        )}
      </div>
    </div>
  );
}
