// src/components/ZombieGame/ZombieGame.style.ts
import styled from "styled-components";

export const SGameScreen = styled.div`
  max-width: 540px;
  box-sizing: border-box;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-image: url("/picture/bgc/TetrisBg5.png");
  margin: 0 auto;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  padding: 20px 12px 10px;
  position: relative;
  .timer {
    display: inline;
    background-color: rgba(0, 0, 0, 0.6);
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 18px;
    font-weight: bold;
    z-index: 20;
    position: sticky;
    top: 10px;
    left: 16px;
    width: 60px;
    height: 40px;
  }
  .right {
    display: flex;
    gap: 10px;
    position: absolute;
    top: 10px;
    right: 16px;
    .scoreWrapper {
      background-color: rgba(0, 0, 0, 0.6);
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 18px;
      font-weight: bold;
      z-index: 20;
    }
    .volume {
      width: 40px;
      height: 40px;
      cursor: pointer;
    }
  }
  @media (min-width: 1200px) {
    min-height: 100vh;
    height: 100vh;
  }
`;

export const Title = styled.h1`
  color: #d32f2f;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  font-size: 48px;
  margin-bottom: 40px;
`;

// GameScreen
export const GameArea = styled.div`
  width: 100%;
  position: relative;
  flex-grow: 100;
  overflow: hidden;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  height: calc(100vh - 80px);
`;

export const Lane = styled.div`
  flex: 1;
  position: relative;
  height: 100%;
`;
export const ZombieContainer = styled.div`
  position: absolute;
  width: 80px;
  height: 80px;
  background-color: red; // Временный цвет
  z-index: 10;
  transition: top 0.1s linear;
`;
