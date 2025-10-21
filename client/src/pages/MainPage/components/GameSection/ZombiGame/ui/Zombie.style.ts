
import styled from "styled-components";

export const ZombieContainer = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  cursor: pointer;
  transition: transform 0.1s;

  &:active {
    transform: translateX(-50%) scale(0.95);
  }

  &[data-type="normal"] {
    width: 60px;
    height: 80px;
  }

  &[data-type="disco"] {
    width: 60px;
    height: 80px;
  }

  &[data-type="girl"] {
    width: 50px;
    height: 70px;
  }

  &[data-type="giant"] {
    width: 100px;
    height: 140px;
  }
`;

export const ZombieImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

export const HealthBar = styled.div`
  width: 100%;
  height: 5px;
  background-color: #333;
  border-radius: 3px;
  overflow: hidden;
  margin-top: 5px;

  & > div {
    height: 100%;
    transition: width 0.3s;
  }
`;
