import { useNavigate } from "react-router-dom";
import { SMinerStatusGame } from "./Miner.style";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import {
  setMinerGameStatus,
  GameStatus,
} from "../../store/GameStore/MinerGameSlice";
import { useTranslation } from "react-i18next";
interface IMinerStatusGameProps {
  statusText: string;
  repeatClick?: () => void;
}

export const MinerStatusGame = ({
  statusText,
  repeatClick,
}: IMinerStatusGameProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  useEffect(() => {
    dispatch(setMinerGameStatus(GameStatus.FINISHED));
  }, []);
  return (
    <SMinerStatusGame>
      <div className="container">
        <h3>{statusText}</h3>
        <div className="btns">
          <button onClick={repeatClick}>{t("Again")}</button>
          <button
            onClick={() => {
              navigate("/", {
                state: { shouldRefetchUser: true },
              });
            }}
          >
            {t("Home")}
          </button>
        </div>
      </div>
    </SMinerStatusGame>
  );
};
