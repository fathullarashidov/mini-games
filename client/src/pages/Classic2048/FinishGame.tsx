import { useTranslation } from "react-i18next";
import { SFinishGame } from "./Classic2048.style";
interface IFinishGame {
  text: string;
  restartClick: () => void;
  backClick: () => void;
}
export const FinishGame = ({ text, restartClick, backClick }: IFinishGame) => {
  const { t } = useTranslation();
  return (
    <SFinishGame>
      <div>
        <h3>{text}</h3>
        <button onClick={restartClick}>{t("Again")}</button>
        <button onClick={backClick}>{t("Home")}</button>
      </div>
    </SFinishGame>
  );
};
