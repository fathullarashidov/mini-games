// ZombiMan.tsx
import React from "react";
import { SZombieDisco } from "./ZombiItem.style";

interface IZombiItemProps {
  size?: number;
  onClick?: () => void;
  style?: any; // React уже включает правильный тип для pointerEvents
}

export const ZombiDisco = React.memo(
  ({ size = 100, onClick, style }: IZombiItemProps) => {
    return <SZombieDisco size={size} onClick={onClick} style={style} />;
  }
);
