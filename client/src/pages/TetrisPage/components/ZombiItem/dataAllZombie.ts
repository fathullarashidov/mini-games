// Импортируем изображения
import ZombiM1 from "/picture/png/ZombiM1.png";
import ZombiM2 from "/picture/png/ZombiM2.png";
import ZombiM3 from "/picture/png/ZombiM3.png";
import ZombiM4 from "/picture/png/ZombiM4.png";

import ZombiW1 from "/picture/png/ZombiW1.png";
import ZombiW2 from "/picture/png/ZombiW2.png";
import ZombiW3 from "/picture/png/ZombiW3.png";
import ZombiW4 from "/picture/png/ZombiW4.png";

import ZombiD1 from "/picture/png/ZombiDisco1.png";
import ZombiD2 from "/picture/png/ZombiDisco2.png";
import ZombiD3 from "/picture/png/ZombiDisco3.png";
import ZombiD4 from "/picture/png/ZombieDisco4.png";

import ZombiG1 from "/picture/png/ZombieGiant1.png";
import ZombiG2 from "/picture/png/ZombieGiant2.png";
import ZombiG3 from "/picture/png/ZombieGiant3.png";
import ZombiG4 from "/picture/png/ZombieGiant4.png";

import Coin1 from "/picture/png/Coin1.png";
import Coin2 from "/picture/png/Coin2.png";
import Coin3 from "/picture/png/Coin3.png";
import Coin4 from "/picture/png/Coin4.png";
import Coin5 from "/picture/png/Coin5.png";

import Blood1 from "/picture/png/blood1.png";
import Blood2 from "/picture/png/blood2.png";
import Blood3 from "/picture/png/blood3.png";
import Blood4 from "/picture/png/blood4.png";

import { keyframes } from "styled-components";

export const zombiMan = keyframes`
  0% { background-image: url(${ZombiM1}); }
  25% { background-image: url(${ZombiM2}); }
  50% { background-image: url(${ZombiM3}); }
  75% { background-image: url(${ZombiM4}); }
  100% { background-image: url(${ZombiM1}); }
`;

export const zombiWoman = keyframes`
  0% { background-image: url(${ZombiW1}); }
  25% { background-image: url(${ZombiW2}); }
  50% { background-image: url(${ZombiW3}); }
  75% { background-image: url(${ZombiW4}); }
  100% { background-image: url(${ZombiW1}); }
`;
export const zombiDisco = keyframes`
  0% { background-image: url(${ZombiD1}); }
  25% { background-image: url(${ZombiD2}); }
  50% { background-image: url(${ZombiD3}); }
  75% { background-image: url(${ZombiD4}); }
  100% { background-image: url(${ZombiD1}); }
`;
export const zombiGiant = keyframes`
  0% { background-image: url(${ZombiG1}); }
  25% { background-image: url(${ZombiG2}); }
  50% { background-image: url(${ZombiG3}); }
  75% { background-image: url(${ZombiG4}); }
  100% { background-image: url(${ZombiG1}); }
`;
export const blood = keyframes`
0% { background-image: url(${Blood1}); }
  33% { background-image: url(${Blood2}); }
  66% { background-image: url(${Blood3}); }
  100% { background-image: url(${Blood4}); }
`;
export const coin = keyframes`
  0% { 
    background-image: url(${Coin1});
    transform: translateY(0px) scale(0.5); 
    opacity: 0;
  }
  20% { 
    opacity: 1;
    transform: translateY(-20px) scale(1);
  }
  40% { 
    background-image: url(${Coin2});
  }
  60% { 
    background-image: url(${Coin3});
    transform: translateY(-40px) scale(1);
  }
  80% { 
    background-image: url(${Coin4});
    transform: translateY(-60px) scale(0.8);
  }
  100% { 
    background-image: url(${Coin5});
    transform: translateY(-80px) scale(0.5);
    opacity: 0;
  }
`;
