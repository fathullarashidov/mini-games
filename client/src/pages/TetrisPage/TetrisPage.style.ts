import styled from "styled-components";
import bg5 from "/picture/bgc/TetrisBg5.png";

export const BackgroundWrapper = styled.div`
  background-image: url(${bg5});
  max-width: 540px;
  margin: 0 auto;
  padding: 80px 0 0;
  .container {
    position: relative;
    max-width: 540px;
    overflow: hidden;
    margin: 0 auto;
  }
 
`;

export const BackgroundImage = styled.div<{
  src: string;
  isVisible: boolean;
  isAnimating: boolean;
}>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${(props) => props.src});
  background-size: cover;
  background-position: center;
  opacity: ${(props) => (props.isVisible ? 1 : 0)};
  transition: opacity ${(props) => (props.isAnimating ? "0.2s" : "0s")}
    ease-in-out;
`;

export const StartButtonWrapper = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 30px;
  h3 {
    text-align: center;
    font-size: 24px;
    font-family: "Chava";
  }
  button {
    background-image: url("/picture/svg/gameBtnBg.svg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    min-width: 236px;
    min-height: 84px;
    font-size: 16px;
    font-family: "Chava";
    border: none;
    border-radius: 8px;
    cursor: pointer;
    background-color: transparent;
    padding: 0 10px;
  }
`;
