import styled, { keyframes } from "styled-components";

export const show = keyframes`
  0% {
    opacity: 0.5;
    transform: scale(0);
  }
  100%{
    opacity: 1;
    transform: scale(1);
  }
`;

export const SClassic2048 = styled.div`
  display: flex;
  height: 100vh;
  background-color: #fcf8ef;
  justify-content: center;
  align-items: center;
  max-width: 540px;
  margin: 0 auto;

  touch-action: none;
  overscroll-behavior: none;

  /* нужно обязательно указать, чтобы Safari не прокручивал */
  position: fixed;
  width: 100%;
  height: 100%;
  overflow: hidden;
  .header {
    display: flex;
    gap: 10px;
    align-items: center;
    margin-bottom: 50px;

    .logo {
      width: 100px;
      height: 100px;
      color: #fff7ff;
      background-color: #edc501;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 1vmin;
      font-size: 7.7vmin;
      flex-grow: 1;
      position: relative;

      .gameInfo {
        position: absolute;
        width: 24px;
        height: 24px;
        padding: 6px;
        border-radius: 50%;
        top: 10px;
        right: 10px;
        background-color: rgba(0, 0, 0, 0.5);
      }
    }

    .score,
    .timer {
      background-color: #bbada0;
      width: 100px;
      height: 100px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 1vmin;
      font-size: 5vmin;
      padding: 4vmin;
      flex-direction: column;

      .title,
      .subtitle {
        font-size: 4vmin;
        font-weight: 700;
      }
    }
  }
`;

export const SGameArea2048 = styled.div<{ bgColor: string }>`
  padding: 10px;
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 20vmin);
  grid-template-rows: repeat(4, 20vmin);
  gap: 2vmin;
  border-radius: 1vmin;
  transition: background-color 0.3s ease;
  background-color: #bcaea1;
  .cell {
    background-color: ${({ bgColor }) => bgColor};
    background-color: #cdbfb6;
    border-radius: 1vmin;
    display: flex;
    justify-content: center;
    align-items: center;

    font-size: 8.5vmin;
    font-weight: bold;
    color: #ffffff;
    transition: 100ms;
    animation: ${show} 500ms;
    &.cell2 {
      background-color: #fbf8ef;
      color: #cdbfb6;
      animation: ${show} 500ms;
    }
    &.cell4 {
      background-color: #f5bf94 ;
      animation: ${show} 500ms;
    }

    &.cell8 {
      background-color: #f2b179;
    }

    &.cell16 {
      background-color: #f59563;
    }

    &.cell32 {
      background-color: #f57c5f;
    }

    &.cell64 {
      background-color: #f55e39;
    }

    &.cell128 {
      background-color: #edcf72;
    }

    &.cell256 {
      background-color: #edcc61;
    }

    &.cell512 {
      background-color: #edc850;
    }

    &.cell1024 {
      background-color: #edc53f;
    }

    &.cell2048 {
      background-color: #edc22e;
    }
  }
`;

export const SFinishGame = styled.div`
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;

  h3 {
    text-align: center;
    font-size: 8vmin;
    margin-bottom: 10px;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 10px;

    button {
      background-color: orange;
      border: none;
      padding: 10px 20px;
      border-radius: 2vmin;
      font-size: 4vmin;
    }
  }
`;

export const SClassic2048Info = styled.div`
  max-width: 100vmin !important;
  background-color: #bcaea1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 100px 20px 20px;
  .header {
    background-color: #fff9f0;
    border: 1vmin;
    text-align: center;
    padding: 10px;
    border-radius: 2vmin;
    margin-bottom: 12px;
    color: black;
    font-weight: 700;
  }
  .main {
    flex-grow: 1;
    background-color: #fff9f0;
    padding: 3vmin;
    border-radius: 2vmin;
    display: flex;
    flex-direction: column;
    gap: 5vmin;
    p {
      color: black;
      font-weight: 700;
    }
    .swiper {
      flex-grow: 1;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      img {
        width: 200px;
        height: 200px;
        margin: 0 auto;
      }
    }
    .btns-wrapper {
      display: flex;
      justify-content: space-between;
      gap: 0 10px;
      margin: 0 16px 10px;

      button {
        height: 40px;
        font-size: 5vmin;
        flex-grow: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #020002;
        font-weight: 700;
        background-color: #edc22e;
        border-radius: 2vmin;
        border: none;
      }
      .button-prev,
      .button-next {
        width: 40px;
        height: 40px;
        background-color: #edc22e;
        color: white;
        z-index: 10;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 2vmin;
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
`;
