import { useEffect, useCallback, useState, useRef } from "react";
import BloomBlossom from "@/imports/BloomBlossom/index";
import BloomAire from "@/imports/BloomAire/index";
import { useSwipe } from "./useSwipe";

type ActiveLine = "blossom" | "aire";

interface Props {
  onClose: () => void;
}

export default function BloomBlossomOverlay({ onClose }: Props) {
  const [activeLine, setActiveLine] = useState<ActiveLine>("blossom");

  const handleSwipeLeft = useCallback(() => {
    if (activeLine === "blossom") setActiveLine("aire");
  }, [activeLine]);

  const handleSwipeRight = useCallback(() => {
    if (activeLine === "aire") setActiveLine("blossom");
  }, [activeLine]);

  useSwipe({
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
    targetSelector: "\[data-name='Bloom_Box_Left'\]"
  });

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeEl = document.querySelector('[data-name="bytesize:close"]');
    if (closeEl instanceof HTMLElement) closeEl.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    // Swipe threshold 50px
    if (diff > 50) {
      if (activeLine === "blossom") setActiveLine("aire");
    } else if (diff < -50) {
      if (activeLine === "aire") setActiveLine("blossom");
    }
    touchStartX.current = null;
  }, [activeLine]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as Element;

      // Line tab switching — data-name="Line_Name" (Blossom) or "Bloom_Line" (Aire)
      const lineNameEl = target.closest('[data-name="Line_Name"], [data-name="Bloom_Line"]');
      if (lineNameEl) {
        const text = (target as HTMLElement).textContent?.trim();
        if (text === "AIRE") { setActiveLine("aire"); return; }
        if (text === "BLOSSOM") { setActiveLine("blossom"); return; }
      }

      // Close: X button or backdrop click (outside the white Bloom card)
      const isCloseBtn = !!target.closest('[data-name="bytesize:close"]');
      const insideCard = !!target.closest('[data-name="Bloom"]');
      if (isCloseBtn || !insideCard) onClose();
    },
    [onClose]
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bloom collection"
      className="fixed inset-0 z-50"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {activeLine === "blossom" ? <BloomBlossom /> : <BloomAire />}
    </div>
  );
}
