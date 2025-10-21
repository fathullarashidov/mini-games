import styled from "styled-components";

export const SLeaderBoardUser = styled.div`
  background-color: #1c1c1c;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .img {
    width: 22px;
    height: 22px;
    margin: 0 4px 0 3px;
    background-image: url("/picture/svg/testCoin.svg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    font-size: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    .taskCoin {
      width: 14px;
      height: 14px;
    }
  }
  .lottie {
    width: 24px;
    height: 24px;
  }
  .leftSide {
    display: flex;
    align-items: center;
    gap: 10px;
    .prizePlace {
      width: 24px;
      height: 24px;
    }
    #leaderUser {
      border-radius: 50%;
      width: 40px;
      height: 40px;
    }
    .userInfo {
      display: flex;
      flex-direction: column;
      gap: 4px;
      .points {
        display: flex;
        align-items: center;
        img {
          width: 19px;
          height: 19px;
        }
        span {
          color: #8e8e93;
        }
      }
    }
  }
  .prize {
    display: flex;
    align-items: center;
    gap: 0 6px;

    .lottie {
      width: 24px;
      height: 24px;
    }

    span {
      font-size: 16px;
    }
  }
`;
