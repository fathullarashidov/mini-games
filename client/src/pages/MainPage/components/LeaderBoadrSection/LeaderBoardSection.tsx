import { useTranslation } from "react-i18next";
import { useGetAllWinnerUsersQuery } from "../../../../store/Api/authApi";
import { Header } from "../UI/Header/Header";
import { LeaderBoardUSer } from "../UI/LeaderBoardUser/LeaderBoardUSer";
import { SLeaderBoardSection } from "./LeaderBoardSection.style";
import { useMoneyMask } from "../../../../hooks/useMoneyMask";
const prizes = [
  { prize: " 250 000 so’m", prizePlace: "🥇" },
  { prize: " 150 000 so’m", prizePlace: "🥈" },
  { prize: " 100 000 so’m", prizePlace: "🥉" },
];

export const LeaderBoardSection = () => {
  const { data: users } = useGetAllWinnerUsersQuery(null);
  const { t } = useTranslation();
  const { formatWithSpaces } = useMoneyMask();

  return (
    <SLeaderBoardSection>
      <Header title={t("Leaderboards")} />
      <div className="LeaderWrapper">
        {users &&
          users.map((user, index) => {
            const prizeItem = prizes[index];

            return (
              <LeaderBoardUSer
                key={user.id || index}
                {...(prizeItem
                  ? { medalText: prizeItem.prizePlace }
                  : { medalText: `#${index + 1}` })}
                leaderUserImg="/picture/svg/IlyaG.svg"
                userName={user.username || "Аноним"}
                point={formatWithSpaces(user.balance?.toLocaleString()) || "0"}
                {...(prizeItem?.prize ? { prize: prizeItem.prize } : {})}
              />
            );
          })}
      </div>
    </SLeaderBoardSection>
  );
};
