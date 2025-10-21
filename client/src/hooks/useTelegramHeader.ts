import { useEffect, useState } from "react";

export function useTelegramHeaderOffset() {
  const [headerOffset, setHeaderOffset] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;

    if (!tg) {
      console.warn("Telegram WebApp API не найден");
      return;
    }

    const initialHeight = window.innerHeight;

    tg.ready?.();
    tg.expand?.();
    tg.requestFullscreen?.();
    tg.disableVerticalSwipes?.();
    tg.disableClosingConfirmation?.();

    requestAnimationFrame(() => {
      const expandedHeight = window.innerHeight;
      const coefficient = tg.viewportHeight || 1;
      const actualHeight = expandedHeight * coefficient;

      const offset = Math.max(0, initialHeight - actualHeight); // не даём отрицательные значения

      console.log("🧠 viewportHeight:", coefficient);
      console.log("📏 initialHeight:", initialHeight);
      console.log("📏 actualHeight:", actualHeight);
      console.log("📐 headerOffset:", offset);

      setHeaderOffset(offset);
      setViewportHeight(actualHeight);
      localStorage.setItem("telegram_header_offset", offset.toString());
    });
  }, []);

  return { headerOffset, viewportHeight };
}
