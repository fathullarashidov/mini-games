import styled from "styled-components";
export const SUserSection = styled.section`
  display: flex;
  flex-direction: column;
  margin: 80px 16px 0;

  .balanceImg {
    background: url("/picture/kris.svg") center/ contain no-repeat;
    width: 35px;
    height: 35px;
    padding: 7px;
    img {
      width: 100%;
    }
  }
  .info {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    padding-top: 16px;
    .user {
      display: flex;
      align-items: center;
      gap: 0 10px;
      img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
      }
      h4 {
        font-weight: 400;
        font-size: 20px;
      }
    }
    .options {
      display: flex;
      gap: 0 8px;
      div {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background-color: #76768052;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
      }
    }
  }
  .balance {
    margin-bottom: 24px;
    h5 {
      font-size: 13px;
      color: #dadada;
      font-weight: 400;
      margin-bottom: 4px;
    }
    .desc {
      display: flex;
      gap: 10px;
      align-items: center;
      .logo {
        width: 34px;
        height: 34px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .point {
        font-size: 40px;
      }
      .isVisible {
        cursor: pointer;
        opacity: 0.5;
      }
    }
  }
  .btnWrapper {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 16px;

    a:nth-child(1) {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0 4px;
      font-family: "SF Pro Text Medium";
      width: 100%;
      border-radius: 12px;
      background-color: white;
      color: #1f2fc1;
      padding: 14px;
      border: none;
      font-size: 17px;
      font-weight: 500;
      img {
        width: 24px;
        height: 20px;
      }
    }
    a:nth-child(2) {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      border-radius: 12px;
      padding: 14px;
      border: none;
      font-size: 17px;
      font-weight: 500;
      background-color: #5562cf;
      font-family: "SF Pro Text Medium";
      img {
        margin-right: 4px;
        width: 24px;
        height: 20px;
      }
    }
  }
  @media (min-width: 1200px) {
    margin-top: 10px;
  }
`;

export const ModalContainer = styled.div`
  background: white;
  border-radius: 20px;
  padding: 24px;
  width: 90vw;
  max-width: 400px;
  text-align: center;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  h3 {
    font-size: 20px;
    font-weight: 600;
    color: #2d2d2d;
    margin-bottom: 12px;
  }
  p {
    font-size: 16px;
    color: #666;
    margin-bottom: 20px;
  }
  a {
    display: inline-block;
    background-color: #229ed9;
    color: white;
    padding: 10px 20px;
    border-radius: 12px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.3s;

    &:hover {
      background-color: #1b8fc7;
    }
  }
`;
