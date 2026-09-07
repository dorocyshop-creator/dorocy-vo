import { useEffect, useCallback } from "react";
import Sunlit from "@/imports/Sunlit/index";

interface Props {
  onClose: () => void;
}

export default function SunlitOverlay({ onClose }: Props) {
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

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as Element;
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
      aria-label="Sunlit collection"
      className="fixed inset-0 z-50"
      onClick={handleClick}
    >
      <Sunlit />
    </div>
  );
}
