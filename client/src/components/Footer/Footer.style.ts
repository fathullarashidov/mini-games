import styled from "styled-components";

export const SFooter = styled.footer`
  position: fixed;
  bottom: 0;
  width: 100%;
  max-width: 530px;
  right: 50%;
  transform: translate(50%);
  background-color: #1c1c1e;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px;
  z-index: 100;
  nav {
    width: 100%;
    ul {
      display: flex;
      justify-content: space-between;
      align-items: center;

      li {
        flex-grow: 1;
        list-style: none;
        a {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          color: #8e8e93;
          &._active svg path {
            stroke: #007aff; 
            fill: #007aff;
          }
          &._active {
            color: #007aff; 
          }
        }
      }
    }
  }
`;
