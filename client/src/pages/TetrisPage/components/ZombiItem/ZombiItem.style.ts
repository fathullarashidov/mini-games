import styled, { keyframes } from "styled-components";
import {
  blood,
  coin,
  zombiDisco,
  zombiGiant,
  zombiMan,
  zombiWoman,
} from "./dataAllZombie";

export const SCoin = styled.div`
  width: 50px;
  height: 50px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: ${coin} 2s linear infinite;
`;
export const SBlood = styled.div`
  width: 86px;
  height: 100px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: ${blood} 0.5s linear 1;
`;
const pointsAnimation = keyframes`
  0% {
    opacity: 0;
    transform: translateY(0) scale(0.5);
  }
  20% {
    opacity: 1;
    transform: translateY(-20px) scale(1.2);
  }
  100% {
    opacity: 0;
    transform: translateY(-40px) scale(0.8);
  }
`;

export const SPoints = styled.div<{ type: string }>`
  position: absolute;
  color: ${({ type }) =>
    type === "giant"
      ? "#ffd700"
      : type === "girl"
      ? "#ff69b4"
      : type === "disco"
      ? "#00ffff"
      : "#ffffff"};
  font-size: ${({ type }) =>
    type === "giant" ? "24px" : type === "girl" ? "20px" : "18px"};
  font-weight: bold;
  text-shadow: 0 0 5px #000, 0 0 3px #000;
  animation: ${pointsAnimation} 1.2s ease-out forwards;
  white-space: nowrap;
  z-index: 1001;
`;

export const SZombieMan = styled.button<{ size?: number }>`
  width: ${(props) => props.size || 100}px;
  height: ${(props) => (props.size ? props.size - 100 : 100)}px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: ${zombiMan} 0.5s linear infinite;
  cursor: pointer;
  position: absolute;
  bottom: 0;
  border: none;

  /* 🔧 GPU-ускорение и стабильность */
  will-change: transform, background-image;
  transform: translateZ(0);
  backface-visibility: hidden;
`;
export const SZombieWoman = styled.button<{ size?: number }>`
  width: ${(props) => props.size || 100}px;
  height: ${(props) => (props.size ? props.size - 100 : 100)}px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: ${zombiWoman} 0.5s linear infinite;
  cursor: pointer;
  position: absolute;
  bottom: 0;
  border: none;

  /* 🔧 GPU-ускорение и стабильность */
  will-change: transform, background-image;
  transform: translateZ(0);
  backface-visibility: hidden;
`;
export const SZombieDisco = styled.button<{ size?: number }>`
  width: ${(props) => props.size || 100}px;
  height: ${(props) => (props.size ? props.size - 100 : 100)}px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: ${zombiDisco} 0.5s linear infinite;
  cursor: pointer;
  position: absolute;
  bottom: 0;
  border: none;

  /* 🔧 GPU-ускорение и стабильность */
  will-change: transform, background-image;
  transform: translateZ(0);
  backface-visibility: hidden;
`;
export const SZombiGiant = styled.button<{ size?: number }>`
  width: ${(props) => props.size || 100}px;
  height: ${(props) => (props.size ? props.size - 100 : 100)}px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: ${zombiGiant} 0.5s linear infinite;
  cursor: pointer;
  position: absolute;
  bottom: 0;
  border: none;

  /* 🔧 GPU-ускорение и стабильность */
  will-change: transform, background-image;
  transform: translateZ(0);
  backface-visibility: hidden;
`;
