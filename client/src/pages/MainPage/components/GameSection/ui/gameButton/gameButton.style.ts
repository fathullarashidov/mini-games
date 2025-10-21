import ZombiW1 from "/picture/png/ZombiW1.png";
import ZombiW2 from "/picture/png/ZombiW2.png";
import ZombiW3 from "/picture/png/ZombiW3.png";
import ZombiW4 from "/picture/png/ZombiW4.png";
import styled, { keyframes } from "styled-components";
const zombiWoman = keyframes`
  0% { background-image: url(${ZombiW1}); }
  25% { background-image: url(${ZombiW2}); }
  50% { background-image: url(${ZombiW3}); }
  75% { background-image: url(${ZombiW4}); }
  100% { background-image: url(${ZombiW1}); }
`;
interface ISGameProps {
  $area: string;
  $bgImg?: string;
}
export const SGameButton = styled.div<ISGameProps>`
  grid-area: ${(props) => props.$area};
  border-radius: 8px;
  background: url(${(props) => props.$bgImg}) center / cover no-repeat;
  cursor: pointer;

  a {
    display: flex;
    justify-content: space-between;
    padding: 10px;
    height: calc(26.7vw - 4px);
    max-height: 140px;
    .bg {
      border-radius: 8px;

      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: start;
      h5 {
        font-size: 28px;
      }
      span {
        svg {
          font-size: 16px;
          margin-left: 6px;
        }
      }
      @media (max-width: 480px) {
        h5 {
          font-size: 20px;
        }
        span {
          font-size: 14px;
        }
      }
    }
    .zombie {
      max-width: 90px;
      width: calc(20vw - 18px);
      height: 100%;
      background-position: center;
      background-size: contain;
      background-repeat: no-repeat;
      animation: ${zombiWoman} 0.3s linear infinite;
      background-color: transparent;
      border: none;
    }
  }
`;
export const SComingSoon = styled.div<{ $bgColor?: string; $area: string }>`
  height: calc(26.7vw - 4px);
  max-height: 140px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.$bgColor};
  grid-area: ${(props) => props.$area};
  border-radius: 8px;
  text-align: center;
  position: relative;
  &.miner {
    background-image: url("/picture/svg/miner.svg");
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
  }
  a {
    width: 100%;
    height: 100%;
    padding: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    .wrapper {
      border-radius: 8px;
      width: 38vmin;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: start;
      .container {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
        h5 {
          font-size: 28px;
        }
        span {
          svg {
            font-size: 16px;
            margin-left: 6px;
          }
        }
      }
      .miner {
        position: absolute;
        bottom: 20px;
        right: 10px;
        width: calc(10vw + 21px);
        max-width: 75px;
      }

      @media (max-width: 480px) {
        h5 {
          font-size: 20px;
        }
        span {
          font-size: 14px;
        }
      }
    }
    .game2048 {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      h2 {
        font-size: calc(13.3vw + 8px);
        font-weight: 900;
        @media (min-width: 540px) {
          font-size: 80px;
        }
      }
    }
    h2 {
      font-size: 15px;
    }
  }
`;

export const SZombie = styled.div``;
