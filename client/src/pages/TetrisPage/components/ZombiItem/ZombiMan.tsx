import React, { useEffect, useState } from "react";
import { SZombieMan } from "./ZombiItem.style";

interface IZombiItemProps {
  size?: number;
  onClick?: () => void;
  style?: any;
}

export const ZombiMan = React.memo(({ size = 100, onClick, style }: IZombiItemProps) => {
  const [key, setKey] = useState(Date.now());

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        // Заставим React пересоздать элемент (анимация запустится заново)
        setKey(Date.now());
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  return <SZombieMan key={key} size={size} onClick={onClick} style={style} />;
});
