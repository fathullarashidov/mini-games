import { Link, useNavigate } from "react-router-dom";
import { SButton } from "../WithdrawPage.style";
import { SAplicationSubmited } from "./AplicationSubmited.style";
import { usePageLoaded } from "../../../hooks/usePageLoaded";
import { Loader } from "../../../components/Loader/Loader";
import { useTranslation } from "react-i18next";
interface IAplicationSubmitedProps {}

const AplicationSubmited = ({}: IAplicationSubmitedProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const isPageLoaded = usePageLoaded();

  if (!isPageLoaded) {
    return <Loader />;
  }
  return (
    <SAplicationSubmited>
      <div className="main">
        <div className="status">
          <img src="/picture/gif/hourglass.gif" alt="" />
          <h3>{t("Application submitted")}</h3>
          <p>{t("The application has been sent.")}</p>
        </div>
      </div>
      <div className="footer">
        <Link to={"/history-page"}>{t("Go to history")}</Link>

        <SButton onClick={() => navigate(`/`)}>{t("Go to main menu")}</SButton>
      </div>
    </SAplicationSubmited>
  );
};

export default AplicationSubmited;
