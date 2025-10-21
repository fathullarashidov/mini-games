import { SHistoryPage } from "./HistoryPage.style";
import { Loader } from "../../components/Loader/Loader";
import { usePageLoaded } from "../../hooks/usePageLoaded";
import { Historys } from "./ui/Historys/Historys";
import { useGetUserWalletByIdQuery } from "../../store/Api/wallet";
import { useSelector } from "react-redux";
import { selectUserId } from "../../store/UserStore/userSelector";
import { NoWithdraw } from "./ui/NoWithdraw/NoWithdraw";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useTelegramBackButton } from "../../hooks/useTelegramBackButton";

interface IHistoryPageProps {}

const HistoryPage = ({}: IHistoryPageProps) => {
  const user_id = useSelector(selectUserId);
  const { data: historyData, refetch } = useGetUserWalletByIdQuery(user_id);

  useTelegramBackButton("/");

  useEffect(() => {
    refetch();
  }, []);
  const isPageLoaded = usePageLoaded();

  const { t } = useTranslation();
  if (!isPageLoaded) {
    return <Loader />;
  }

  return (
    <SHistoryPage>
      <div className="container">
        <header>
          <h3>{t("History")}</h3>
        </header>
        <div className="historyMain">
          {historyData?.length ? (
            <Historys data={historyData} />
          ) : (
            <NoWithdraw />
          )}
        </div>
      </div>
    </SHistoryPage>
  );
};

export default HistoryPage;
