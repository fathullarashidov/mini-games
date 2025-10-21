import { Link } from "react-router-dom";
import { SComingSoon, SGameButton } from "./gameButton.style";
import { useTranslation } from "react-i18next";

interface IGameButtonProps {
  gameName?: string;
  area: string;
  bgImg?: string;
  path?: string;
  bgColor?: string;
  children?: any;
  className?: string;
}

export const GameButton = ({
  gameName,
  area,
  bgImg,
  bgColor,
  path = "#",
  className,
  children,
}: IGameButtonProps) => {
  const { t } = useTranslation();

  return bgImg ? (
    <SGameButton $area={area} $bgImg={bgImg}>
      <Link to={path}>
        <div className="bg">
          <h5>{gameName}</h5>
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
        <div className="zombie" />
      </Link>
    </SGameButton>
  ) : (
    <SComingSoon className={className} $area={area} $bgColor={bgColor}>
      <Link to={path} className="comingSoon">
        {children}
      </Link>
    </SComingSoon>
  );
};
