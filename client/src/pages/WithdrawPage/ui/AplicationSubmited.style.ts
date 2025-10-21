import styled from "styled-components";

export const SAplicationSubmited = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 100vh;
  max-width: 540px;
  margin: 0 auto;
  background-color: #000;
  padding: 0 16px 42px;
  .main {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-grow: 1;
    .status {
      display: flex;
      flex-direction: column;
      align-items: center;
      img {
        width: 150px;
        height: 150px;
        margin-bottom: 24px;
      }
      h3 {
        font-size: 30px;
        margin-bottom: 8px;
      }
      p {
        color: rgba(235, 235, 245, 0.6);
        text-align: center;
      }
    }
  }
  .footer {
    text-align: center;
    a {
      display: block;
      color: rgba(235, 235, 245, 0.6);
      text-decoration: underline;
      margin-bottom: 16px;
    }
  }
`;
