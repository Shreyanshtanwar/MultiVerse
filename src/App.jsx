import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Anime from "./pages/Anime";
import Marvel from "./pages/Marvel";
import DC from "./pages/DC";
import Compare from "./pages/Compare";
import CharacterProfile from "./pages/CharacterProfile";

export default function App() {
  return (
    <BrowserRouter>
      {/* Ambient background */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: `
          radial-gradient(ellipse 80% 60% at 20% 10%, rgba(232,67,147,0.08) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 80% 80%, rgba(0,212,255,0.07) 0%, transparent 55%),
          radial-gradient(ellipse 50% 40% at 50% 50%, rgba(245,166,35,0.04) 0%, transparent 50%)
        `,
      }} />

      <div style={{ position: "relative", zIndex: 2 }}>
        <Navbar />
        <Routes>
          <Route path="/"                  element={<Anime />} />
          <Route path="/marvel"            element={<Marvel />} />
          <Route path="/dc"                element={<DC />} />
          <Route path="/compare"           element={<Compare />} />
          <Route path="/character/:id"     element={<CharacterProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
