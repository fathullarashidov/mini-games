import { useState } from "react";
import { useSwipeable } from "react-swipeable";
import { SAdsPopUp } from "./MainSlider.style";
import eysAnimation from "../../../../assets/eyes.json";
import Lottie from "lottie-react";

interface AdsPopUpProps {
  onClose: () => void;
}

export const AdsPopUp = ({ onClose }: AdsPopUpProps) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handlers = useSwipeable({
    onSwipedDown: handleClose,
    preventScrollOnSwipe: true,
    trackTouch: true,
  });

  return (
    <SAdsPopUp isClosing={isClosing} {...handlers} onClick={handleClose}>
      <div className="wrapper" onClick={(e) => e.stopPropagation()}>
        <div className="closebtn"></div>
        <div className="content">
          <div className="gif">
            <Lottie animationData={eysAnimation} loop={true} />
          </div>
          <h4>Want to turn off ads?</h4>
          <p>
            Ads keep the app free and earn you points. You can turn off ads
            anytime in your profile.
          </p>
        </div>
        <button onClick={handleClose}>Got it</button>
      </div>
    </SAdsPopUp>
  );
};
