import { useEffect, useRef } from "react";

export function useSwipe({ 
  onSwipeLeft, 
  onSwipeRight,
  targetSelector
}: { 
  onSwipeLeft: () => void; 
  onSwipeRight: () => void;
  targetSelector?: string;
}) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number | null>(null);
  const isValidTarget = useRef<boolean>(false);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      
      if (targetSelector) {
        const target = e.target as Element;
        if (!target.closest(targetSelector)) {
          isValidTarget.current = false;
          return;
        }
      }
      
      isValidTarget.current = true;
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      touchStartTime.current = Date.now();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isValidTarget.current || touchStartX.current === null || touchStartY.current === null || touchStartTime.current === null) return;
      
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const touchEndTime = Date.now();

      const diffX = touchStartX.current - touchEndX;
      const diffY = touchStartY.current - touchEndY;
      const diffTime = touchEndTime - touchStartTime.current;

      touchStartX.current = null;
      touchStartY.current = null;
      touchStartTime.current = null;
      isValidTarget.current = false;

      // Swipe must be fast (under 800ms)
      if (diffTime > 800) return;

      // Must be mostly horizontal and distance > 40px
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
        if (diffX > 0) {
          onSwipeLeft();
        } else {
          onSwipeRight();
        }
      }
    };

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [onSwipeLeft, onSwipeRight, targetSelector]);
}
