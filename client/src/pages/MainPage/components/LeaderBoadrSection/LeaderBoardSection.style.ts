import styled from "styled-components";

export const SLeaderBoardSection = styled.section`
  background-color: ${(props) => props.theme.colors.bgBlack};
  padding: 0 16px 85px;
  .LeaderWrapper {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  button {
    display: block;
  }
`;
