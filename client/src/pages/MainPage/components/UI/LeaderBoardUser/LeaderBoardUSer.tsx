import { SLeaderBoardUser } from "./LeaderBoardUser.style";
import dollar from "../../../../../assets/loopmoney.json";
import Storm from "/src/assets/storm.json";
import Lottie from "lottie-react";
interface ILeaderBoardUSerProps {
  medalSrc?: string;
  medalText?: any;
  leaderUserImg: string;
  userName: string;
  point: string;
  prize?: string;
}

export const LeaderBoardUSer = ({
  medalSrc,
  medalText,
  leaderUserImg,
  point,
  userName,
  prize,
}: ILeaderBoardUSerProps) => {
  return (
    <SLeaderBoardUser>
      <div className="leftSide">
        {medalSrc ? (
          <img className="prizePlace" src={medalSrc} alt="medalSrc" />
        ) : (
          <span>{medalText}</span>
        )}

        <img src={leaderUserImg} alt="leaderUserImg" id="leaderUser" />
        <div className="userInfo">
          <div className="name">{userName}</div>
          <div className="points">
            <div className="img">
              <Lottie
                className="taskCoin"
                autoplay={false}
                loop={false}
                animationData={Storm}
                initialSegment={[0, 1]}
              />
            </div>
            <span>{point}</span>
          </div>
        </div>
      </div>
      {prize ? (
        <div className="prize">
          <Lottie className="lottie" animationData={dollar} loop={true} />
          {prize}
        </div>
      ) : (
        <div className="prize">
          <img src="/picture/Vector.svg" alt="Telegram premium" />
          <span>Premium</span>
        </div>
      )}
    </SLeaderBoardUser>
  );
};
