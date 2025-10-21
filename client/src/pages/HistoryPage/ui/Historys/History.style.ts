import styled from "styled-components";

export const SHistorys = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px 0;
  width: 100%;
  .historyElem {
    display: flex;
    justify-content: space-between;
    padding: 8px 16px;
    border-radius: 8px;
    background-color: rgba(28, 28, 28, 1);
    h4 {
      margin-bottom: 6px;
      font-family: "SF Pro Rounded";
    }
    span {
      color: rgba(235, 235, 245, 0.6);
    }
    .right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      div {
        display: flex;
        img {
          width: 18px;
          height: 18px;
          margin-right: 4px;
        }
      }
      .status {
        border-radius: 30px;
        padding: 4px 8px;
        font-family: "SF Pro Rounded";
        &.process {
          color: rgba(255, 204, 0, 1);
          background-color: rgba(255, 204, 0, 0.1);
        }
        &.success {
          color: rgba(52, 199, 89, 1);
          background-color: rgba(52, 199, 89, 0.1);
        }
        &.denied {
          color: rgba(255, 59, 48, 1);
          background-color: rgba(255, 59, 48, 0.1);
        }
      }
    }
  }
`;
