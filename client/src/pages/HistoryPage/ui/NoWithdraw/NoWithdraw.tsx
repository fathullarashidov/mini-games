import Lottie from "lottie-react";
import { SNoWithdraw } from "./NoWithdraw.style";
import monkeyAnimation from "../../../../assets/monkey_json.json";
import { useTranslation } from "react-i18next";
interface INoWithdrawProps {}

export const NoWithdraw = ({}: INoWithdrawProps) => {
  const { t } = useTranslation();

  return (
    <SNoWithdraw>
      <div className="status">
        <div className="gif">
          <Lottie animationData={monkeyAnimation} loop={true} />
        </div>
        <h3>{t("No withdraw yet")}</h3>
        <p>{t("the withdraw list is empty for now")}</p>
      </div>
    </SNoWithdraw>
  );
};
