import styled from "styled-components";

export const SHistoryPage = styled.div`
  .container {
    max-width: 540px;
    margin: 0 auto 16px;
    min-height: 100vh;
    padding: 80px 16px 24px;
    color: black;
    background-color: #000;
    display: flex;
    flex-direction: column;
    position: relative;
    header {
      top: 12px;
      right: 0;
      display: flex;
      margin-bottom: 16px;
      width: 100%;
      padding: 0 16px;
      position: relative;
      div {
        display: flex;
        gap: 0 6px;
        padding: 0 6px;
        cursor: pointer;
        position: absolute;
        top: 0;
        left: 0;
      }
      h3 {
        flex-grow: 1;
        text-align: center;
        font-family: "SF Pro";
      }
    }
    .historyMain {
      flex-grow: 1;
      display: flex;
      padding: 16px 0;
    }
  }
  @media (min-width: 1200px) {
    .container {
      padding-top: 10px;
    }
  }
`;
