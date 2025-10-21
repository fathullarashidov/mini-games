// ZombiWoman.tsx
import React from "react";
import { SZombieWoman } from "./ZombiItem.style";

interface IZombiItemProps {
  size?: number;
  onClick?: () => void;
  style?: any;
}

export const ZombiWoman = React.memo(
  ({ size = 86, onClick, style }: IZombiItemProps) => {
    return <SZombieWoman size={size} onClick={onClick} style={style} />;
  }
);
