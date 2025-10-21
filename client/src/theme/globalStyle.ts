import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: ${(props) => props.theme.colors.white};
    user-select: none;  
    -webkit-user-select: none; /* для WebKit */
    -moz-user-select: none;    /* для Firefox */
    -ms-user-select: none;     /* для IE/Edge */
    user-select: none;         /* стандартное */
  }
a{
  text-decoration: none;
}
  html, body {
    height: 100%;
    width: 100%;
    font-family: "SFProRoundedMedium";
    background-color: "#0C1EBB";
    padding-top: env(safe-area-inset-top);
    padding-left: env(safe-area-inset-left);
    padding-right: env(safe-area-inset-right);
    padding-bottom: env(safe-area-inset-bottom);
    
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 500;
  }

`;
