import { Timer } from "../../../components/UI/Timer/Timer";
import { SMinerHeader } from "../Miner.style";
import { useSelector } from "react-redux";
import { selectMinerGameStatus } from "../../../store/GameStore/MinerGameSlice";
import { useEffect } from "react";
import { useMoneyMask } from "../../../hooks/useMoneyMask";
interface IMinerHaderProps {
  points?: number;
  infoClick: () => void;
  repeatClick: () => void;
}

export const MinerHeader = ({
  points = 0,
  infoClick,
  repeatClick,
}: IMinerHaderProps) => {
  const gameStatus = useSelector(selectMinerGameStatus);
  const { formatWithSpaces } = useMoneyMask();
  useEffect(() => {
    console.log(gameStatus);
  }, [gameStatus]);
  return (
    <SMinerHeader className="rounded">
      <h1>САПЁР</h1>
      <div className="optionWrapper">
        <Timer gameStatus={gameStatus} time={5} repeatClick={repeatClick} />
        <div>
          <p>💰 {formatWithSpaces(points)}</p>
          <img
            onClick={infoClick}
            alt="question_mark"
            src="/picture/svg/questionMark.svg"
          />
          {/*  */}
        </div>
      </div>
    </SMinerHeader>
  );
};
