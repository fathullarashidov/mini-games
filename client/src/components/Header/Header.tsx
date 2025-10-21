import { SHeader } from "./Heade.style";

export const Header = () => {
  return (
    <SHeader>
      <div>
        <img src="/picture/svg/close.svg" alt="close" />
        <span>Close</span>
      </div>
      <div>
        <img src="/picture/svg/arrDownWhite.svg" alt="" />
        <img src="/picture/svg/threeDots.svg" alt="" />
      </div>
    </SHeader>
  );
};
