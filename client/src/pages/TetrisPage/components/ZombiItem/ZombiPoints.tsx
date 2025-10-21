import { SPoints } from "./ZombiItem.style";

interface IZombiPointsProps {
  points: number;
  type: "normal" | "disco" | "girl" | "giant";
}

export const ZombiPoints = ({ points, type }: IZombiPointsProps) => {
  return <SPoints type={type}>+{points}</SPoints>;
};