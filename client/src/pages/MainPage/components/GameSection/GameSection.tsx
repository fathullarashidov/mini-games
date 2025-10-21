import { useTranslation } from "react-i18next";
import { Header } from "../UI/Header/Header";
import { SGameSection } from "./GameSection.style";
import { GameButton } from "./ui/gameButton/gameButton";
import zombiBg from "/picture/bgc/zombiBgBtn.png";
export const GameSection = () => {
  const { t } = useTranslation();

  return (
    <SGameSection>
      <Header title={t("Games")} />

      <div className="gameOptions">
        <GameButton
          bgImg={zombiBg}
          area="t"
          gameName={t("Zombie Rush!")}
          path="/tetris-page"
        />

        <GameButton
          className="miner"
          area="m"
          gameName={t("COMING SOON")}
          path={"/miner-game"}
          children={
            <div className="wrapper">
              <div className="container">
                <h5>Miner</h5>
                <span>
                  {t("Play")}
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 10.677L7 5.677L2 0.677002"
                      stroke="white"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          }
        />

        <GameButton
          bgColor={` radial-gradient(78.85% 132.35% at 83% 57%, #FFBD4A 0%, #AF7F2D 100%) /* warning: gradient uses a rotation that is not supported by CSS and may not behave as expected */;
          `}
          area="c"
          gameName={t("COMING SOON")}
          path="/game-2048"
          children={
            <div className="game2048">
              <h2>2048</h2>
            </div>
          }
        />
        <GameButton
          bgColor={`radial-gradient(50% 50% at 50% 50%, #F8ACFF 0%, #872790 100%);
          `}
          area="p"
          path="/"
          children={<h2>{t("COMING SOON")}</h2>}
        />
        <GameButton
          bgColor={` linear-gradient(270deg, #48FF30 0%, #1E8511 73.41%);
          `}
          area="ta"
          children={<h2>{t("COMING SOON")}</h2>}
        />
      </div>
    </SGameSection>
  );
};
