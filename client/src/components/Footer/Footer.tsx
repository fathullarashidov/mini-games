import { SFooter } from "./Footer.style";
import { FooterLink } from "./ui/FooterLink";
import {
  home,
  homeActive,
  game,
  gameActive,
  tournament,
  tournamentActive,
  profile,
  profileActive,
} from "./dataFooterSvg";
import { useTranslation } from "react-i18next";
export const Footer = () => {
  const { t } = useTranslation();
  return (
    <SFooter>
      <nav>
        <ul>
          <FooterLink
            path={`/`}
            text={t("Home")}
            src={home}
            activeSrc={homeActive}
          />
          <FooterLink
            path="/game-page"
            text={t("Game")}
            src={game}
            activeSrc={gameActive}
          />
          <FooterLink
            path="/tournament-page"
            text={t("Tournament")}
            activeSrc={tournamentActive}
            src={tournament}
          />
          <FooterLink
            path="/profile-page"
            text={t("Profile")}
            activeSrc={profileActive}
            src={profile}
          />
        </ul>
      </nav>
    </SFooter>
  );
};
