import styled from "styled-components";
export const STasksItem = styled.div`
  background-color: #1c1c1c;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  position: relative;
  .disable {
    width: 100%;
    height: 100%;
    background-color: rgba(28, 28, 28, 0.5);
    position: absolute;
    top: 0;
    right: 0;
    border-radius: 8px;
  }
  .left {
    display: flex;
    align-items: center;
    gap: 0 10px;

    .desc {
      display: flex;
      flex-direction: column;
      justify-content: center;
      h4 {
        font-family: "SFProRoundedMedium";
      }
      p {
        display: flex;
        align-items: center;
        margin: 0;
        span {
          font-size: 13px;
          color: #ebebf599;
        }
        .img {
          width: 13px;
          height: 13px;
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
            width: 8px;
            height: 8px;
          }
        }
        span:nth-child(1) {
          color: white;
        }
      }
    }
  }
  button,
  a {
    font-size: 15px;
    line-height: 127%;
    padding: 4px 22px;
    border-radius: 40px;
    background-color: #0c1ebb;
    border: none;
    letter-spacing: 1px;
    font-family: "SFProRoundedBold";
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
