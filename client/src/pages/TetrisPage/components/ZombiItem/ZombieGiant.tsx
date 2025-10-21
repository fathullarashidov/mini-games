import { SZombiGiant } from "./ZombiItem.style";

interface IZombiItemProps {
  size?: number;
  onClick?: () => void;
  style?: any;
}

export const ZombiGiant = ({ size = 100, onClick, style }: IZombiItemProps) => {
  return <SZombiGiant size={size} onClick={onClick} style={style} />;
};
