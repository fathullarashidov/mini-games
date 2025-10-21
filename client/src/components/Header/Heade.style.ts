import styled from "styled-components";

export const SHeader = styled.header`
  display: flex;
  max-width: 540px;
  justify-content: space-between;
  padding: 8px 16px;
  margin-bottom: 20px;
  div {
    background-color: #76768052;
    width: 76px;
    border-radius: 20px;
    padding: 9px;
    color: ${(props) => props.theme.colors.white};
    display: flex;
    justify-content: space-between;
    cursor: pointer;
    img {
      width: 16px;
      height: 16px;
    }
  }
`;
