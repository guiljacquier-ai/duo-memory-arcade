import { Link } from "@tanstack/react-router";
import { BookOpen, Feather, Swords, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { getMuted, setMuted, startAmbience } from "@/lib/sfx";
export function SoundToggle() {
  const [muted, setMute] = useState(true);
  useEffect(() => {
    const sync = () => setMute(getMuted());
    sync();
    window.addEventListener("chroniques-sound", sync);
    return () => window.removeEventListener("chroniques-sound", sync);
  }, []);
  return (
    <button
      className="sound-toggle"
      aria-label={muted ? "Activer le son" : "Couper le son"}
      onClick={() => {
        setMute(!muted);
        setMuted(!muted);
        if (muted) startAmbience();
      }}
    >
      {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      <span>{muted ? "Muet" : "Son"}</span>
    </button>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden>
            ⚔
          </span>
          <div>
            <div className="brand-name">
              CHRONIQUES
              <br />À DEUX
            </div>
            <div className="brand-sub">Les liens font les légendes</div>
          </div>
        </Link>
        <nav className="site-nav" aria-label="Espaces">
          <Link
            to="/"
            className="nav-link"
            activeOptions={{ exact: true }}
            activeProps={{ "aria-current": "page" }}
          >
            <BookOpen size={14} />
            La chronique
          </Link>
          <Link to="/atelier" className="nav-link" activeProps={{ "aria-current": "page" }}>
            <Feather size={14} />
            L'Atelier
          </Link>
          <Link to="/aventure" className="nav-link" activeProps={{ "aria-current": "page" }}>
            <Swords size={14} />
            L'aventure
          </Link>
        </nav>
        <SoundToggle />
      </header>
      <main className="page-content">{children}</main>
    </div>
  );
}
