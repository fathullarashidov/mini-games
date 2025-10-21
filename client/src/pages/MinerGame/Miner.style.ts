import styled, { keyframes } from "styled-components";
const pulseShadow = keyframes`
      0% {
        box-shadow: 0 0 0 0 rgba(56, 184, 82, 0.8);
      }
      50% {
        box-shadow: 0 0 20px 10px rgba(56, 184, 82, 0.6);
      }
      100% {
        box-shadow: 0 0 0 0 rgba(56, 184, 82, 0.8);
      }
    `;
export const SMiner = styled.div`
  max-width: 540px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 80px 16px 20px;
  background-color: #596474;
  .wrapper {
    min-height: 100vh;
    .rounded {
      background-color: #242947;
      padding: 20px;
      margin-bottom: 20px;
      border-bottom: 6px solid #1b1f36;
      border-right: 6px solid #1b1f36;
      border-left: 6px solid #717d94;
      border-top: 6px solid #717d94;
    }

    .main {
      display: flex;
      flex-wrap: wrap;
    }

    .field.active.flag {
      background-image: url("/picture/Miner/flag-in-hole.png");
      background-color: green;
      background-position: center;
      background-size: cover;
    }

    .field.bomb {
      background-image: url(/img//bomb.png);
      background-color: #66a663;
      background-position: center;
      background-size: 30px;
    }
  }
`;

export const SMinerHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0 10px;
  h1 {
    font-family: "Chava";
    font-weight: 700;
    font-size: 36px;
  }
  .optionWrapper {
    display: flex;
    justify-content: space-between;
    width: 100%;
    div {
      display: flex;
      align-items: center;
      gap: 10px;
      p {
        font-size: 26px;
        font-family: "Chava";
      }
      img {
        width: 28px;
        height: 28px;
        background-color: black;
        padding: 6px;
        border-radius: 50%;
        background-color: rgb(9, 18, 66);
      }
    }
  }
`;

export const SMinerSettings = styled.div`
  flex-basis: 500px;
  flex-grow: 1;
  h2 {
    font-size: 26px;
    text-align: center;
    margin-bottom: 30px;
    font-family: "Chava";
  }
  .score {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 20px;
    margin-bottom: 20px;
    position: static;
    .point {
      flex-basis: 50px;
      background-color: #1d2039;
      padding: 8px 10px;
      flex-grow: 1;
      text-align: center;
      font-family: "Chava";
      border-top: 4px solid #3a3f6e; /* Светлый верх */
      border-left: 4px solid #3a3f6e; /* Светлый левый */
      border-right: 4px solid #0f1123; /* Тёмный правый */
      border-bottom: 4px solid #0f1123; /* Тёмный нижний */
      box-shadow: inset 1px 1px 0 #4c507d, inset -1px -1px 0 #0f1123;
      cursor: pointer;
      font-size: 20px;
      &.active {
        border-top: 4px solid #0f1123;
        border-left: 4px solid #0f1123;
        border-right: 4px solid #3a3f6e;
        border-bottom: 4px solid #3a3f6e;
        box-shadow: inset -1px -1px 0 #4c507d, inset 1px 1px 0 #0f1123;
      }
    }
  }
  .gameBtn {
    width: 100%;
    padding: 10px;
    background-color: #38b852;
    border-left: 6px solid #596474;
    border-top: 6px solid #596474;
    border-right: 6px solid #66a663;
    border-bottom: 6px solid #66a663;
    font-family: "Chava";
    cursor: pointer;
    font-size: 24px;
    border: none;
    border-radius: 4px;
    box-shadow: 0 0 0 rgba(56, 184, 82, 0.6);
    transition: transform 0.2s;
    &:not(.end-game) {
      animation: ${pulseShadow} 1s infinite;
    }
    &.end-game {
      background-color: rgb(202, 31, 31);
      border-bottom: 6px solid rgb(146 24 24);
      border-right: 6px solid rgb(146 24 24);
    }
    &:hover {
      transform: scale(1.05);
    }
  }
`;

export const SMinerArea = styled.div`
  flex-grow: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  .gameField {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 3px;
    .field {
      font-family: "Chava";
      width: 35px;
      height: 35px;
      border-bottom: 3px solid #1b1f36;
      border-right: 3px solid #1b1f36;
      border-left: 3px solid #717d94;
      border-top: 3px solid #717d94;
      background-color: #1d2039;
      cursor: pointer;
      font-size: 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      touch-action: manipulation; /* Улучшает отзывчивость на касания */
      user-select: none; /* Отключает выделение при касании */
      -webkit-tap-highlight-color: transparent;
      &.active {
        background-color: #797e9a;
      }
    }
  }
`;

export const SMinerStart = styled.div`
  background-color: #596474;
  min-height: 100vh;
  margin: 0 auto;
  padding: 80px 16px 20px;
  max-width: 100vmin;
  .container {
    background-color: #acb7c7;
    min-height: calc(100vh - 100px);
    border-left: 6px solid #e0eafb;
    border-top: 6px solid #e0eafb;
    border-right: 6px solid #737d8e;
    border-bottom: 6px solid #737d8e;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .header {
      border-left: 4px solid #727c8d;
      border-top: 4px solid #727c8d;
      border-right: 4px solid #e0eafb;
      border-bottom: 4px solid #e0eafb;
      padding: 12px 0;
      text-align: center;
      color: #101b2b;
      font-family: "Chava";
      text-transform: capitalize;
    }

    .main {
      flex-grow: 1;
      border-left: 4px solid #727c8d;
      border-top: 4px solid #727c8d;
      border-right: 4px solid #e0eafb;
      border-bottom: 4px solid #e0eafb;
      position: relative;

      .swiper {
        height: 100%;

        .swiper-slide {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          text-align: center;
          img {
            width: 220px;
          }
          p {
            color: #101b2b;
            font-weight: 700;
            font-size: 14px;
            font-family: "Chava";
            margin-top: 20px;
          }
        }
      }

      /* Стили для стрелок навигации */
      .btns-wrapper {
        display: flex;
        justify-content: space-between;
        gap: 0 10px;
        margin: 0 16px 10px;

        button {
          height: 40px;
          border-left: 4px solid #e0eafb;
          border-top: 4px solid #e0eafb;
          border-right: 4px solid #737d8e;
          border-bottom: 4px solid #737d8e;
          flex-grow: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #020002;
          font-weight: 700;
          font-family: "Chava";
          background-color: transparent;
        }
        .button-prev,
        .button-next {
          width: 40px;
          height: 40px;
          background-color: #acb7c7;

          color: white;
          z-index: 10;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-left: 4px solid #e0eafb;
          border-top: 4px solid #e0eafb;
          border-right: 4px solid #737d8e;
          border-bottom: 4px solid #737d8e;
          color: #020002;
          &::after {
            font-size: 20px;
            font-weight: bold;
          }
        }

        .button-prev {
          &::after {
            content: "<";
          }
        }

        .button-next {
          &::after {
            content: ">";
          }
        }
      }
    }
  }
`;

export const SMinerStatusGame = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  .container {
    width: 90vw;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px 20px;
    margin-bottom: 20px;
    h3 {
      font-family: "Chava";
    }
    .btns {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: 20px;
      button {
        width: 100%;
        background-color: #1d2039;
        padding: 8px 10px;
        text-align: center;
        font-family: "Chava";
        border-top: 4px solid #3a3f6e;
        border-left: 4px solid #3a3f6e;
        border-right: 4px solid #0f1123;
        border-bottom: 4px solid #0f1123;
        box-shadow: inset 1px 1px 0 #4c507d, inset -1px -1px 0 #0f1123;
        cursor: pointer;
        font-size: 16px;
        &.active {
          border-top: 4px solid #0f1123;
          border-left: 4px solid #0f1123;
          border-right: 4px solid #3a3f6e;
          border-bottom: 4px solid #3a3f6e;
          box-shadow: inset -1px -1px 0 #4c507d, inset 1px 1px 0 #0f1123;
        }
      }
    }
  }
`;
