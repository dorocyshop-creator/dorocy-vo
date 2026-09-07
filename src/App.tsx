import { useState, useCallback, useRef, useEffect } from "react";
import VicenzaoroDorocy from "@/imports/VicenzaoroDorocy/index";
import BloomBlossomOverlay from "@/components/BloomBlossomOverlay";
import TheLineOverlay from "@/components/TheLineOverlay";
import ArcOverlay from "@/components/ArcOverlay";
import ReliefOverlay from "@/components/ReliefOverlay";
import SunlitOverlay from "@/components/SunlitOverlay";

const COLLECTION_KEYS = [
  "01_Bloom",
  "02_The_Line",
  "03_Arc",
  "04_Relief",
  "05_Sunlit",
];

// ─── Video source ─────────────────────────────────────────────────────────────
// Place your video file at public/video/intro.mp4 (or .webm — webm preferred).
// You can also use a CDN URL: "https://cdn.example.com/intro.webm"
const INTRO_VIDEO_SRC = "/video/intro.mp4";
// ──────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeCollection, setActiveCollection] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const openerRef = useRef<Element | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePageClick = useCallback((e: React.MouseEvent) => {
    const target = e.target as Element;
    for (const key of COLLECTION_KEYS) {
      const card = target.closest(`[data-name="${key}"]`);
      if (card) {
        openerRef.current = card;
        setActiveCollection(key);
        return;
      }
    }
  }, []);

  const handleClose = useCallback(() => {
    setActiveCollection(null);
    if (openerRef.current instanceof HTMLElement) {
      openerRef.current.focus();
    }
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[#040404] overflow-x-clip" onClick={handlePageClick}>

      {/* ── Intro background video ────────────────────────────────────────── */}
      {!isMobile && (
        <>
          <video
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            style={{ objectFit: "cover", zIndex: 0 }}
            src={INTRO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 w-full h-full pointer-events-none bg-[rgba(4,4,4,0.62)]"
            style={{ zIndex: 1 }}
          />
        </>
      )}
      {/* ─────────────────────────────────────────────────────────────────── */}

      <div className="relative" style={{ zIndex: 2 }}>
        <VicenzaoroDorocy />
      </div>

      {/* ── Collection overlays ───────────────────────────────────────────── */}
      {activeCollection === "01_Bloom" && (
        <BloomBlossomOverlay onClose={handleClose} />
      )}
      {activeCollection === "02_The_Line" && (
        <TheLineOverlay onClose={handleClose} />
      )}
      {activeCollection === "03_Arc" && (
        <ArcOverlay onClose={handleClose} />
      )}
      {activeCollection === "04_Relief" && (
        <ReliefOverlay onClose={handleClose} />
      )}
      {activeCollection === "05_Sunlit" && (
        <SunlitOverlay onClose={handleClose} />
      )}
    </div>
  );
}
