import Lottie from "lottie-react";
import { SLoader } from "./Loader.style";
import Storm from "/src/assets/storm.json";
export const Loader = () => {
  return (
    <SLoader>
      <Lottie className="loader" animationData={Storm} />
      {/* <img src="/picture/gif/balance.gif" alt="" className="loader" /> */}
      {/* <div className="loader"></div> */}
    </SLoader>
  );
};
