import { useState, useEffect } from "react";

const useSwipe = (onSwipe: (direction: string) => void) => {
  const [touchStart, setTouchStart] = useState<[number, number] | null>(null);
  const [touchEnd, setTouchEnd] = useState<[number, number] | null>(null);

  const minSwipeDistance = 50;

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      setTouchEnd(null);
      setTouchStart([e.touches[0].clientX, e.touches[0].clientY]);
    };

    const handleTouchMove = (e: TouchEvent) => {
      setTouchEnd([e.touches[0].clientX, e.touches[0].clientY]);
    };

    const handleTouchEnd = () => {
      if (!touchStart || !touchEnd) return;

      const xDiff = touchStart[0] - touchEnd[0];
      const yDiff = touchStart[1] - touchEnd[1];

      // Horizontal swipe
      if (Math.abs(xDiff) > Math.abs(yDiff)) {
        if (xDiff > minSwipeDistance) {
          onSwipe("left");
        } else if (-xDiff > minSwipeDistance) {
          onSwipe("right");
        }
      }
      // Vertical swipe
      else {
        if (yDiff > minSwipeDistance) {
          onSwipe("up");
        } else if (-yDiff > minSwipeDistance) {
          onSwipe("down");
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [touchStart, touchEnd, onSwipe]);
};

export default useSwipe;
