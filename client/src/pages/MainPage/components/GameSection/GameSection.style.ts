import styled from "styled-components";

export const SGameSection = styled.section`
  background-color: ${(props) => props.theme.colors.bgBlack};
  padding: 16px;
  border-radius: 12px 12px 0 0;

  .gameOptions {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    grid-template-areas:
      "t t t t m m m"
      "c c c c c c c"
      "p p ta ta ta ta ta";
    gap: 8px;
  }
`;
