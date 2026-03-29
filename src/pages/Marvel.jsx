import CharacterCard from "../components/CharacterCard";
import marvelData from "../data/marvelData";
import useIsMobile from "../hooks/useIsMobile";

export default function Marvel() {
  const heroIconUrl = "https://assets.newsweek.com/wp-content/uploads/2025/08/827449-marvel-movie-release-dates-2018.png?w=1600&quality=80&webp=1";
  const isMobile = useIsMobile();

  return (
    <main style={{ padding: isMobile ? "0 16px 56px" : "0 48px 80px", maxWidth: 1400, margin: "0 auto" }}>

      {/* Hero */}
      <div style={{
        margin: "40px 0 52px",
        padding: isMobile ? "20px 18px" : "44px 52px",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 22,
        backdropFilter: "blur(18px)",
        display: "flex", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? 16 : 32,
        flexDirection: isMobile ? "column" : "row",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(110deg,rgba(239,68,68,.08) 0%,transparent 45%,rgba(245,166,35,.06) 100%)",
          pointerEvents: "none",
        }} />
        <img
          src={heroIconUrl}
          alt="Multiverse logo"
          style={{
            width: 110,
            height: 110,
            objectFit: "cover",
            flexShrink: 0,
            animation: "floatIcon 3s ease-in-out infinite",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.03)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4), 0 0 18px rgba(245,166,35,0.28)",
          }}
        />
        <div>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: isMobile ? "2.3rem" : "3.4rem", lineHeight: 1, letterSpacing: ".04em",
            background: "linear-gradient(135deg,#fff 30%,#ef4444 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>Marvel Universe</h1>
          <p style={{ marginTop: 10, fontSize: isMobile ? ".95rem" : "1.05rem", color: "#6b6b9a", lineHeight: 1.65, maxWidth: 480 }}>
            Earth's mightiest heroes. Explore the power rankings of the Marvel universe's finest.
          </p>
        </div>
        <div style={{ marginLeft: isMobile ? 0 : "auto", display: "flex", gap: isMobile ? 10 : 20, flexShrink: 0, width: isMobile ? "100%" : "auto", flexWrap: isMobile ? "wrap" : "nowrap" }}>
          {[["6","Heroes"],["3","Teams"],["∞","Stories"]].map(([num, label]) => (
            <div key={label} style={{
              padding: isMobile ? "12px 14px" : "16px 22px", textAlign: "center",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
            }}>
              <span style={{
                display: "block",
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "1.8rem", fontWeight: 900, color: "#ef4444",
              }}>{num}</span>
              <span style={{ fontSize: ".75rem", color: "#6b6b9a", letterSpacing: ".1em", textTransform: "uppercase" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section header */}
      <div style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", marginBottom: 28, gap: isMobile ? 10 : 0, flexDirection: isMobile ? "column" : "row" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: isMobile ? "wrap" : "nowrap" }}>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "1.7rem" : "2.1rem", letterSpacing: ".06em" }}>
            Marvel Heroes
          </h2>
          <span style={{
            fontSize: ".72rem", fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", padding: "4px 12px", borderRadius: 99,
            background: "linear-gradient(135deg,#ef4444,rgba(239,68,68,.2))",
            color: "#ef4444", border: "1px solid rgba(239,68,68,.3)",
            boxShadow: "0 0 16px rgba(239,68,68,0.3)",
          }}>⚡ Mightiest</span>
        </div>
        <span style={{
          fontSize: ".85rem", fontWeight: 600, letterSpacing: ".08em",
          textTransform: "uppercase", color: "#00d4ff",
          borderBottom: "1px solid #00d4ff", cursor: "pointer",
        }}>View All →</span>
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
        gap: 24,
      }}>
        {marvelData.map((char, i) => (
          <CharacterCard key={char.id} char={char} index={i} />
        ))}
      </div>
    </main>
  );
}
