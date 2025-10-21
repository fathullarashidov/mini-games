import styled from "styled-components";

export const SWithdrawPage = styled.div`
  max-width: 540px;
  margin: 0px auto 16px;
  min-height: 100vh;
  padding: 80px 16px 24px;
  color: black;
  background-color: #000;
  display: flex;
  flex-direction: column;
  .container {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    header {
      padding: 8px 0;
      margin-bottom: 16px;
      position: relative;
      display: flex;
      justify-content: center;
      div {
        position: absolute;
        top: 10px;
        left: 0;
        display: flex;
        gap: 0 6px;
        padding: 0 6px;
        cursor: pointer;
      }
      h3 {
        font-family: "SF Pro";
      }
    }
    .withdrawOptions {
      display: flex;
      background-color: rgba(118, 118, 128, 0.4);
      border-radius: 7px;
      button {
        padding: 8px 0;
        border-radius: 7px;
        width: 50%;
        background-color: transparent;
        border: none;
        cursor: pointer;
        color: rgba(235, 235, 245, 0.6);
      }
      button.active {
        background-color: white;
        color: #000;
      }
    }
    .withdrawMain {
      flex-grow: 1;
      padding: 60px 0 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .balanceWrapper {
        text-align: center;
        margin-bottom: 60px;
        .balance {
          width: 100%;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          font-size: 40px;
          position: relative;
          .input-wrapper {
            input {
              background-color: transparent;

              color: #fff;
              border: none;
              outline: none;
              text-align: center;
              margin-right: 4px;
              font-size: 40px;
              display: inline;
            }
          }
          .input-wrapper._error input,
          .input-wrapper._error span {
            color: #ff3b30;
          }
          .error {
            font-size: 13px;
            color: #ff3b30;
          }
        }
        h3 {
          font-size: 40px;
          margin-bottom: 40px;
        }
        .curretnBalance {
          span {
            display: block;
            color: rgba(235, 235, 245, 0.6);
            font-size: 13px;
            margin-bottom: 6px;
          }
          div {
            display: flex;
            justify-content: center;
            gap: 0 4px;
            img {
              width: 24px;
              height: 24px;
            }
            p {
              font-size: 20px;
            }
          }
        }
      }
      .withdrawBalanceSendInfo {
        p {
          font-size: 13px;
          color: rgba(235, 235, 245, 0.6);
          margin-bottom: 16px;
          img {
            margin-right: 4px;
          }
          &:nth-child(1) {
            margin-bottom: 8px;
          }
        }
      }
    }
  }
  @media (min-width: 1200px) {
    .container {
      padding-top: 10px;
    }
  }
`;
export const SButton = styled.button`
  background-color: rgba(12, 30, 187, 1);
  width: 100%;
  border: 0;
  padding: 14px 0;
  border-radius: 12px;
  font-size: 18px;
  cursor: pointer;
  &:disabled {
    background-color: rgba(6, 15, 94, 1);
  }
`;
