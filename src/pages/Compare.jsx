import { useState } from "react";
import CharacterCard from "../components/CharacterCard";
import animeData from "../data/animeData";
import marvelData from "../data/marvelData";
import dcData from "../data/dcData";
import useIsMobile from "../hooks/useIsMobile";

const allCharacters = [...animeData, ...marvelData, ...dcData];

export default function Compare() {
  const [selected, setSelected] = useState([]);
  const [filter, setFilter] = useState("All");
  const [brokenImages, setBrokenImages] = useState({});
  const isMobile = useIsMobile();

  const handleCompare = (char) => {
    setSelected(prev => {
      if (prev.find(c => c.id === char.id)) return prev.filter(c => c.id !== char.id);
      if (prev.length >= 2) return [prev[1], char];
      return [...prev, char];
    });
  };

  const filtered = filter === "All"
    ? allCharacters
    : allCharacters.filter(c =>
        filter === "Anime"  ? animeData.find(a => a.id === c.id)  :
        filter === "Marvel" ? marvelData.find(a => a.id === c.id) :
        dcData.find(a => a.id === c.id)
      );

  const [a, b] = selected;

  const markBrokenImage = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderFighterVisual = (char) => {
    if (char.image && !brokenImages[char.id]) {
      return (
        <img
          src={char.image}
          alt={char.name}
          loading="lazy"
          onError={() => markBrokenImage(char.id)}
          style={{
            width: isMobile ? 92 : 112,
            height: isMobile ? 92 : 112,
            borderRadius: 16,
            objectFit: "cover",
            objectPosition: "center top",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            marginBottom: 8,
          }}
        />
      );
    }

    return <span style={{ fontSize: "4rem", display: "block", marginBottom: 8 }}>{char.emoji}</span>;
  };

  return (
    <main style={{ padding: isMobile ? "0 16px 56px" : "0 48px 80px", maxWidth: 1400, margin: "0 auto" }}>

      {/* Header */}
      <div style={{ margin: "40px 0 36px" }}>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: isMobile ? "2.2rem" : "3rem", letterSpacing: ".06em",
          background: "linear-gradient(135deg,#00d4ff,#a0e8ff)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>⚡ Power Clash</h1>
        <p style={{ color: "#6b6b9a", fontSize: "1rem", marginTop: 6 }}>
          Select two characters from any universe to compare their power levels.
        </p>
      </div>

      {/* Compare panel */}
      {selected.length > 0 && (
        <div style={{
          marginBottom: 40,
          padding: isMobile ? "20px 16px" : "36px 44px",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 22,
          backdropFilter: "blur(18px)",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(110deg,rgba(0,212,255,.06) 0%,transparent 50%,rgba(245,166,35,.05) 100%)",
            pointerEvents: "none",
          }} />

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, gap: 10 }}>
            <h3 style={{
              fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "1.5rem" : "1.9rem", letterSpacing: ".04em",
              background: "linear-gradient(135deg,#00d4ff,#a0e8ff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Head-to-Head</h3>
            <button onClick={() => setSelected([])} style={{
              padding: "6px 14px", borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.07)",
              background: "transparent", color: "#6b6b9a", cursor: "pointer",
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 600,
              fontSize: ".85rem", letterSpacing: ".06em", textTransform: "uppercase",
            }}>Clear</button>
          </div>

          {!b ? (
            <p style={{ color: "#6b6b9a" }}>
              Select a second character to compare against <strong style={{ color: "#f0f0ff" }}>{a.name}</strong>.
            </p>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto 1fr", gap: isMobile ? 18 : 28, alignItems: "center" }}>
                {/* Fighter A */}
                <div style={{ textAlign: "center" }}>
                  {renderFighterVisual(a)}
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.6rem", letterSpacing: ".04em" }}>{a.name}</div>
                  <div style={{ fontSize: ".8rem", color: "#6b6b9a", marginBottom: 12 }}>{a.series}</div>
                  <span style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: isMobile ? "2.4rem" : "3rem", fontWeight: 900,
                    color: a.power >= b.power ? "#f5a623" : "#6b6b9a",
                  }}>{a.power}</span>
                </div>

                {/* VS */}
                <div style={{ textAlign: "center" }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "2.1rem" : "3rem", letterSpacing: ".1em",
                    background: "linear-gradient(135deg,#e84393,#00d4ff)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>VS</div>
                  <div style={{ fontSize: ".75rem", color: "#6b6b9a", marginTop: 4 }}>
                    {Math.abs(a.power - b.power)} pts diff
                  </div>
                </div>

                {/* Fighter B */}
                <div style={{ textAlign: "center" }}>
                  {renderFighterVisual(b)}
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.6rem", letterSpacing: ".04em" }}>{b.name}</div>
                  <div style={{ fontSize: ".8rem", color: "#6b6b9a", marginBottom: 12 }}>{b.series}</div>
                  <span style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: isMobile ? "2.4rem" : "3rem", fontWeight: 900,
                    color: b.power >= a.power ? "#f5a623" : "#6b6b9a",
                  }}>{b.power}</span>
                </div>
              </div>

              {/* Winner banner */}
              {a.power !== b.power && (
                <div style={{
                  marginTop: 24, padding: "14px 20px", borderRadius: 12,
                  background: "rgba(245,166,35,0.08)",
                  border: "1px solid rgba(245,166,35,0.2)",
                  textAlign: "center",
                  fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: "1rem",
                  color: "#f5a623", letterSpacing: ".04em",
                }}>
                  🏆 {a.power > b.power ? a.name : b.name} wins with a power of {Math.max(a.power, b.power)}!
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: isMobile ? "wrap" : "nowrap" }}>
        {["All", "Anime", "Marvel", "DC"].map(tab => (
          <button key={tab} onClick={() => setFilter(tab)} style={{
            padding: isMobile ? "8px 14px" : "8px 20px",
            fontFamily: "'Rajdhani', sans-serif",
            fontWeight: 700, fontSize: isMobile ? ".82rem" : ".9rem",
            letterSpacing: ".08em", textTransform: "uppercase",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 8, cursor: "pointer",
            transition: "all .25s",
            background: filter === tab ? "rgba(255,255,255,0.08)" : "transparent",
            color: filter === tab ? "#f0f0ff" : "#6b6b9a",
          }}>{tab}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
        gap: 24,
      }}>
        {filtered.map((char, i) => (
          <CharacterCard
            key={char.id} char={char} index={i}
            onCompare={handleCompare}
            isSelected={!!selected.find(c => c.id === char.id)}
          />
        ))}
      </div>
    </main>
  );
}
