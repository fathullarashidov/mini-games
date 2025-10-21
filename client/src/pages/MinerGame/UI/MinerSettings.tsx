import { useDispatch } from "react-redux";
import { SMinerSettings } from "../Miner.style";
import { setGamePoint } from "../../../store/GameStore/MinerGameSlice";

import { useTranslation } from "react-i18next";

interface IMinerSettingsProps {
  btnClick: () => void;
  btnText: string;
  mineOption: boolean;
}

export const MinerSettings = ({
  btnClick,
  btnText,
  mineOption = false,
}: IMinerSettingsProps) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const handleAddPoints = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    if (target.classList.contains("point")) {
      const value = Number(target.innerText);
      if (!isNaN(value)) {
        dispatch(setGamePoint(value));

        // Удаляем active у всех кнопок
        const allButtons = document.querySelectorAll(".point");
        allButtons.forEach((btn) => btn.classList.remove("active"));

        // Добавляем active только к выбранной
        target.classList.add("active");
      }
    }
  };

  return (
    <>
      {mineOption && (
        <SMinerSettings className="rounded">
          <h2>{t("Amount of Mines")}</h2>
          <div className="score" onClick={handleAddPoints}>
            <button className="point active">5</button>
            <button className="point">10</button>
            <button className="point">15</button>
            <button className="point">20</button>
          </div>

          <button
            id="gameBtn"
            className={`gameBtn ${
              btnText === "ЗАВЕРШИТЬ ИГРУ" ? "end-game" : ""
            }`}
            onClick={btnClick}
          >
            {btnText}
          </button>
        </SMinerSettings>
      )}
    </>
  );
};
