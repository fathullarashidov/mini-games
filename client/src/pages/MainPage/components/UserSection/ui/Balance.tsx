import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  selectBalance,
  selectWallet,
} from "../../../../../store/UserStore/userSelector";
import { useTranslation } from "react-i18next";
import { useMoneyMask } from "../../../../../hooks/useMoneyMask";

export const Balance = React.memo(() => {
  const [balanceOrWallet, setBalanceOrWallet] = useState<boolean>(true);
  const userWallet = useSelector(selectWallet);
  const userBalance = useSelector(selectBalance);
  const { t } = useTranslation();
  const { formatWithSpaces } = useMoneyMask();
  const wallet = formatWithSpaces(userWallet);
  const balance = formatWithSpaces(userBalance);
  return (
    <div className="balance">
      <h5>{balanceOrWallet ? t("Current balance") : t("Current wallet")}</h5>
      <div className="desc">
        <div className="logo">
          {balanceOrWallet ? (
            <div className="balanceImg">
              <img src="/picture/gif/balance.gif" alt="" />
            </div>
          ) : (
            <img src="/picture/gif/wallet.gif" alt="wallet gif" />
          )}
        </div>

        <div className="point">
          {!balanceOrWallet ? `${wallet} UZS` : balance}
        </div>
        <img
          onClick={() => {
            setBalanceOrWallet((prev) => !prev);
          }}
          className="isVisible"
          src={"/picture/svg/userSwitchBtn.svg"}
          alt=""
        />
      </div>
    </div>
  );
});
