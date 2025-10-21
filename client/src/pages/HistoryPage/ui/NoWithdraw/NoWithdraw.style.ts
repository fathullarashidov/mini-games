import styled from "styled-components";

export const SNoWithdraw = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-grow: 1;

  .status {
    display: flex;
    flex-direction: column;
    align-items: center;
    .gif {
      width: 150px;
      height: 150px;
      margin-bottom: 24px;
    }
    h3 {
      font-size: 30px;
      margin-bottom: 8px;
      text-align: center;
    }
    p {
      color: rgba(235, 235, 245, 0.6);
      text-align: center;
    }
  }
`;
