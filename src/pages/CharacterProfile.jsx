import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import animeData from "../data/animeData";
import marvelData from "../data/marvelData";
import dcData from "../data/dcData";
import useIsMobile from "../hooks/useIsMobile";

const allCharacters = [...animeData, ...marvelData, ...dcData];

export default function CharacterProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const isMobile = useIsMobile();
  const char = allCharacters.find(c => c.id === Number(id));

  if (!char) return (
    <div style={{ textAlign: "center", padding: isMobile ? "56px 20px" : "100px 48px", color: "#6b6b9a" }}>
      <div style={{ fontSize: "4rem", marginBottom: 16 }}>❓</div>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem" }}>Character not found</h2>
      <button onClick={() => navigate(-1)} style={{
        marginTop: 20, padding: "10px 24px",
        fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
        background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
        color: "#f0f0ff", borderRadius: 8, cursor: "pointer",
        fontSize: ".95rem", letterSpacing: ".06em", textTransform: "uppercase",
      }}>← Go Back</button>
    </div>
  );

  const stats = [
    { label: "Power",     value: char.power,               max: 100 },
    { label: "Speed",     value: Math.round(char.power * 0.92), max: 100 },
    { label: "Defense",   value: Math.round(char.power * 0.85), max: 100 },
    { label: "Technique", value: Math.round(char.power * 0.88), max: 100 },
  ];

  return (
    <main style={{ padding: isMobile ? "0 16px 56px" : "0 48px 80px", maxWidth: 900, margin: "0 auto" }}>

      {/* Back */}
      <button onClick={() => navigate(-1)} style={{
        marginTop: isMobile ? 20 : 32, marginBottom: isMobile ? 20 : 32,
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "9px 20px",
        fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
        background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
        color: "#6b6b9a", borderRadius: 8, cursor: "pointer",
        fontSize: ".9rem", letterSpacing: ".06em", textTransform: "uppercase",
        transition: "color .2s",
      }}>← Back</button>

      {/* Profile card */}
      <div style={{
        background: "#0b0b1f",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 22, overflow: "hidden",
        position: "relative",
      }}>
        {/* Top accent */}
        <div style={{
          height: 4,
          background: `linear-gradient(90deg,${char.barFrom},${char.barTo})`,
          boxShadow: `0 0 20px ${char.barFrom}`,
        }} />

        <div style={{
          padding: isMobile ? "22px 18px" : "48px 52px",
          display: "grid", gridTemplateColumns: isMobile ? "1fr" : "auto 1fr", gap: isMobile ? 18 : 48, alignItems: "start",
        }}>
          {/* Avatar */}
          <div style={{
            width: 180, height: 180,
            background: `linear-gradient(135deg,${char.barFrom}33,${char.barTo}22)`,
            borderRadius: 20,
            border: `1px solid ${char.barFrom}44`,
            display: "grid", placeItems: "center",
            flexShrink: 0,
            boxShadow: `0 0 40px ${char.barFrom}44`,
            justifySelf: isMobile ? "center" : "start",
          }}>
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
                  borderRadius: 18,
                }}
              />
            ) : (
              <span style={{ fontSize: "6rem" }}>{char.emoji}</span>
            )}
          </div>

          {/* Info */}
          <div>
            <div style={{
              fontSize: ".75rem", fontWeight: 700, letterSpacing: ".12em",
              textTransform: "uppercase", color: "#6b6b9a", marginBottom: 6,
            }}>{char.series}</div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: isMobile ? "2.3rem" : "3.2rem", letterSpacing: ".04em", lineHeight: 1,
              background: `linear-gradient(135deg,#fff 30%,${char.barFrom} 100%)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>{char.name}</h1>

            <p style={{ marginTop: 14, fontSize: "1rem", color: "#6b6b9a", lineHeight: 1.7, maxWidth: 420 }}>
              {char.bio}
            </p>

            {/* Power badge */}
            <div style={{
              marginTop: 20, display: "inline-flex", alignItems: "center", gap: 10,
              padding: "10px 20px",
              background: `${char.barFrom}18`,
              border: `1px solid ${char.barFrom}44`,
              borderRadius: 10,
            }}>
              <span style={{ fontSize: ".8rem", color: "#6b6b9a", fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase" }}>Power Level</span>
              <span style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "1.6rem", fontWeight: 900, color: char.barFrom,
              }}>{char.power === 99 ? "???" : char.power}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          padding: isMobile ? "22px 18px 30px" : "32px 52px 48px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h3 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "1.6rem", letterSpacing: ".06em", marginBottom: 24,
          }}>Combat Stats</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {stats.map(({ label, value, max }) => (
              <div key={label}>
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  marginBottom: 8,
                  fontSize: ".82rem", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
                }}>
                  <span style={{ color: "#6b6b9a" }}>{label}</span>
                  <span style={{ color: "#f0f0ff", fontFamily: "'Orbitron', sans-serif", fontSize: ".78rem" }}>
                    {value}/{max}
                  </span>
                </div>
                <div style={{
                  height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden",
                }}>
                  <div style={{
                    width: `${(value / max) * 100}%`, height: "100%", borderRadius: 99,
                    background: `linear-gradient(90deg,${char.barFrom},${char.barTo})`,
                    boxShadow: `0 0 10px ${char.barFrom}`,
                    animation: "barGrow 1s cubic-bezier(.4,0,.2,1) both",
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
