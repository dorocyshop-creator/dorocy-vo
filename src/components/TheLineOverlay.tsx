import { useEffect, useCallback, useState, useRef } from "react";
import TheLineRope from "@/imports/TheLineRope/index";
import TheLineString from "@/imports/TheLineString/index";
import TheLinePleats from "@/imports/TheLinePleats-1/index";
import { useSwipe } from "./useSwipe";

type ActiveLine = "rope" | "string" | "pleats";

interface Props {
  onClose: () => void;
}

export default function TheLineOverlay({ onClose }: Props) {
  const [activeLine, setActiveLine] = useState<ActiveLine>("rope");

  const handleSwipeLeft = useCallback(() => {
    const sequence: ActiveLine[] = ["rope", "string", "pleats"];
    const currentIndex = sequence.indexOf(activeLine);
    if (currentIndex < sequence.length - 1) setActiveLine(sequence[currentIndex + 1]);
  }, [activeLine]);

  const handleSwipeRight = useCallback(() => {
    const sequence: ActiveLine[] = ["rope", "string", "pleats"];
    const currentIndex = sequence.indexOf(activeLine);
    if (currentIndex > 0) setActiveLine(sequence[currentIndex - 1]);
  }, [activeLine]);

  useSwipe({
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
    targetSelector: "\[data-name='The Line_Box_Left'\]"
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

    const sequence: ActiveLine[] = ["rope", "string", "pleats"];
    const currentIndex = sequence.indexOf(activeLine);

    if (diff > 50) {
      if (currentIndex < sequence.length - 1) setActiveLine(sequence[currentIndex + 1]);
    } else if (diff < -50) {
      if (currentIndex > 0) setActiveLine(sequence[currentIndex - 1]);
    }
    touchStartX.current = null;
  }, [activeLine]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as Element;

      // Tab switching — data-name="The Line_Line" (Desktop) or "Line_Name" (Mobile)
      const lineEl = target.closest('[data-name="The Line_Line"], [data-name="Line_Name"]');
      if (lineEl) {
        const pEl = target.closest("p");
        if (pEl) {
          const text = pEl.textContent?.trim();
          if (text === "ROPE") { setActiveLine("rope"); return; }
          if (text === "STRING") { setActiveLine("string"); return; }
          if (text === "PLEATS") { setActiveLine("pleats"); return; }
        }
      }

      // Close: X button or backdrop (outside the white card)
      const isCloseBtn = !!target.closest('[data-name="bytesize:close"]');
      // Rope: data-name="The Line" | String/Pleats: data-name="Bloom"
      const insideCard = !!target.closest('[data-name="The Line"], [data-name="Bloom"]');
      if (isCloseBtn || !insideCard) onClose();
    },
    [onClose]
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Line collection"
      className="fixed inset-0 z-50"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {activeLine === "rope" && <TheLineRope />}
      {activeLine === "string" && <TheLineString />}
      {activeLine === "pleats" && <TheLinePleats />}
    </div>
  );
}
