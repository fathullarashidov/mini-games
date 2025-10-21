import { useNavigate } from "react-router-dom";
import { SButton, SWithdrawPage } from "./WithdrawPage.style";
import { ChangeEvent, useEffect, useState } from "react";
import { usePageLoaded } from "../../hooks/usePageLoaded";
import { Loader } from "../../components/Loader/Loader";
import dollars from "/picture/svg/dollars.svg";
import { useSelector } from "react-redux";
import { selectUserId, selectWallet } from "../../store/UserStore/userSelector";
import { useCreateWithdrawMutation } from "../../store/Api/wallet";
import { ICreateWithdrawPayload } from "../../store/Api/types";
import { useTranslation } from "react-i18next";
import { useMoneyMask } from "../../hooks/useMoneyMask";
import { useTelegramBackButton } from "../../hooks/useTelegramBackButton";
interface IWithdrawPageProps {}

const WithdrawPage = ({}: IWithdrawPageProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [amount, setAmount] = useState<string>("0");
  const [buttonError, setButtonError] = useState<boolean>(false);
  const isPageLoaded = usePageLoaded();
  const navigate = useNavigate();
  const userWallet = useSelector(selectWallet);
  const userId = useSelector(selectUserId);
  const [fetchTrigger, {}] = useCreateWithdrawMutation();
  const { t } = useTranslation();
  const { formatWithSpaces } = useMoneyMask();
  useTelegramBackButton("/");
  const handleClick = () => {
    if (Number(amount) < 100000) {
      setHasError(true);
    } else {
      setHasError(false);
    }
  };
  useEffect(() => {
    if (
      Number(amount) > userWallet ||
      Number(amount) <= 0 ||
      Number(amount) < 100000
    ) {
      setButtonError(true);
    } else {
      setButtonError(false);
    }
  }, [amount]);
  const handleAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setAmount(value);
    if (Number(value) >= 100000) {
      setHasError(false);
    }
  };
  const handleSubmit = (event: any) => {
    event.preventDefault();
    const payload: ICreateWithdrawPayload = {
      user_id: userId,
      type: "card",
      amount: Number(amount),
    };
    fetchTrigger(payload);
    navigate("/aplication-submited-page");
  };
  if (!isPageLoaded) {
    return <Loader />;
  }

  return (
    <SWithdrawPage>
      <div className="container">
        <header>
          <h3>{t("Withdraw")}</h3>
        </header>

        <div className="withdrawOptions">
          <button
            onClick={() => setIsActive(true)}
            className={isActive ? "active" : ""}
          >
            {t("Card")} 💳
          </button>
          <button
            onClick={() => setIsActive(false)}
            className={!isActive ? "active" : ""}
          >
            {t("Phone number")} ☎️
          </button>
        </div>

        <form onSubmit={handleSubmit} className="withdrawMain">
          <div className="balanceWrapper">
            <div className="balance">
              <div className={`input-wrapper ${hasError ? "_error" : ""}`}>
                <input
                  className={hasError ? "_error" : ""}
                  type="text"
                  inputMode="numeric"
                  value={amount}
                  onChange={handleAmountChange}
                  onFocus={() => {
                    if (amount === "0") {
                      setAmount("");
                    }
                  }}
                  style={{ width: `${Math.max(amount.length, 1)}ch` }}
                />
                <span>{t("UZS")}</span>
              </div>
              {hasError && (
                <span className="error">{t("Minimum withdrawal")}</span>
              )}
              {userWallet < Number(amount) ? (
                <span className="error">{t("Insufficient wallet")}</span>
              ) : null}
            </div>
            <div className="curretnBalance">
              <span> {t("Current wallet")}</span>
              <div>
                <img src={dollars} alt="" />
                <p>
                  {formatWithSpaces(userWallet)} {t("UZS")}
                </p>
              </div>
            </div>
          </div>

          <div className="withdrawBalanceSendInfo">
            <p>
              ⚠️
              {t("Minimum withdrawal")}
            </p>
            <p>
              ℹ️
              {t("You don't need to enter any details")}
            </p>
            <SButton type="submit" onClick={handleClick} disabled={buttonError}>
              {t("Send")}
            </SButton>
          </div>
        </form>
      </div>
    </SWithdrawPage>
  );
};

export default WithdrawPage;
