import styled, { keyframes, css } from "styled-components";

interface ISMainSlideProps {
  $swiperSlideBg: string;
}

export const SMainSlider = styled.div<ISMainSlideProps>`
  padding: 0 16px 24px;
  background-color: black;
  position: relative;
  .closeSlider {
    position: absolute;
    width: 24px;
    height: 24px;
    z-index: 9;
    top: 4px;
    right: 20px;
    background-color: rgba(255, 255, 255, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    cursor: pointer;
  }

  .swiper {
    height: calc(26.7vw - 4px);
    max-height: 140px;
    border-radius: 8px;

    .swiper-slide {
      background: ${(props) =>
        props.$swiperSlideBg
          ? `url(${props.$swiperSlideBg}) center/cover no-repeat`
          : "none"};

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .black {
        position: relative;
        display: flex;
        height: 100%;
        justify-content: center;
        align-items: center;
        text-align: center;
        z-index: 0; // Чтобы псевдоэлемент был под текстом

        h3 {
          font-size: 16px;
          z-index: 1;
          position: relative;
          font-family: "SF Pro";
        }

        &::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url("/picture/banner.gif");
          background-repeat: no-repeat;
          background-size: cover;
          background-position: center;
          opacity: 0.4; // Прозрачность только фона
          z-index: 0;
        }
      }
    }

    .swiper-pagination {
      width: fit-content;
      padding: 0px 4px;
      border-radius: 10px;
      background-color: white;
      opacity: 0.5;
      left: 50%;
      transform: translateX(-50%);
    }

    .swiper-pagination-bullet-active {
      background-color: black;
    }
  }
`;

const slideIn = keyframes`
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const slideOut = keyframes`
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(100%);
    opacity: 0;
  }
`;
interface AdsPopUpProps {
  isClosing: boolean;
}

export const SAdsPopUp = styled.div<AdsPopUpProps>`
  width: 100%;
  position: fixed;
  z-index: 1000;
  bottom: 0;
  height: 100%;

  left: 0;
  display: flex;
  align-items: end;
  .wrapper {
    padding: 10px 16px;
    height: 400px;
    border-radius: 24px 24px 0 0;
    background-color: #000;
    animation: ${({ isClosing }) =>
      isClosing
        ? css`
            ${slideOut} 0.4s forwards
          `
        : css`
            ${slideIn} 0.4s forwards
          `};

    img {
      display: block;
      width: 150px;
      height: 150px;
      margin: 0 auto;
    }
    h4 {
      text-align: center;
      font-size: 30px;
    }
    p {
      text-align: center;
      color: rgba(235, 235, 245, 0.6);
      margin-bottom: 16px;
    }
    button {
      background-color: rgba(255, 255, 255, 1);
      color: #000;
      width: 100%;
      padding: 14px 0;
      cursor: pointer;
      border-radius: 12px;
    }
    .closebtn {
      width: 40px;
      height: 4px;
      border-radius: 10px;
      background-color: #3c3c43b2;
      margin: 0 auto 20px;
    }
  }
  .gif {
    width: 150px;
    height: 150px;
    margin: 0 auto 24px;
  }
`;
