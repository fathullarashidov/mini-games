import styled, { keyframes } from "styled-components";

const l8 = keyframes`
  to {
    transform: perspective(300px) translateZ(180px);
    opacity: 0;
  }
`;

export const SLoader = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  background-color: black;
  .loader {
    width: 100px;
    height: 157px;
  }
  /* .loader {
    width: 100px;
    height: 207px;
    position: relative;

    &::before,
    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: #ff8001;
      box-shadow: 0 0 0 50px;
      clip-path: polygon(
        100% 0,
        23% 46%,
        46% 44%,
        15% 69%,
        38% 67%,
        0 100%,
        76% 57%,
        53% 58%,
        88% 33%,
        60% 37%
      );
    }

    &::after {
      animation: ${l8} 1s infinite;
      transform: perspective(300px) translateZ(0px);
    }
  } */
`;
