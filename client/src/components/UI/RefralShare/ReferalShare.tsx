import React from "react";
type Props = {
  referralLink: string;
};
export const ReferralShare: React.FC<Props> = ({ referralLink }) => {
  const handleTelegramShare = () => {
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(
      referralLink
    )}&text=${encodeURIComponent("Присоединяйся ко мне в Storm Game! 🎯")}`;
    window.open(shareUrl, "_blank"); // откроется Telegram с ссылкой
  };

  return (
    <div style={{ textAlign: "center" }}>
      <button onClick={handleTelegramShare}>Share</button>
    </div>
  );
};
