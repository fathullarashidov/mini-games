import styled from "styled-components";

export const SStubPage = styled.div`
  min-height: 100vh;
  background-color: #000;
  display: flex;
  justify-content: center;
  align-items: center;
  .content {
    padding: 0 16px;
    .gif {
      width: 150px;
      height: 150px;
      margin: 0 auto;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 20px;
    }
    h4 {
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
