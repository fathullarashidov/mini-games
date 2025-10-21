import { SUserSection } from "./UserSection.style";
import { Link } from "react-router-dom";
import { Balance } from "./ui/Balance";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { TelegramSupportChatModal } from "./ui/TelegramSupportChatModal";
interface UserSectionProps {
  userName?: string;
}

export const UserSection = ({ userName }: UserSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <SUserSection>
      <div className="info">
        <div className="user">
          <img src="/picture/svg/IlyaG.svg" alt="" />
          <h4>
            {t("hello")}
            <br /> {userName}
          </h4>
        </div>
        <div className=" options">
          <div
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <img src="/picture/svg/questionMark.svg" alt="question_mark" />
          </div>
          <div>
            {/* <Link to="https://t.me/kristianarakelyan"> */}
            <img src="/picture/svg/bell.svg" alt="bell" />
            {/* </Link> */}
          </div>
        </div>
      </div>
      <Balance />
      <div className="btnWrapper">
        <Link to="/withdraw-page" className="walletBtn">
          <img src="/picture/svg/withDraw.svg" alt="" />
          {t("Withdraw")}
        </Link>
        <Link to="/history-page" className="walletBtn">
          <img src="/picture/svg/history.svg" alt="" />
          {t("History")}
        </Link>
      </div>
      <TelegramSupportChatModal
        isOpen={isOpen}
        onCloseModal={() => setIsOpen(false)}
      />
    </SUserSection>
  );
};
