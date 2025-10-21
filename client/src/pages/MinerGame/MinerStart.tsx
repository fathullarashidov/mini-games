import Modal from "react-modal";
import { SMinerStart } from "./Miner.style";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Navigation } from "swiper/modules";
import { useTranslation } from "react-i18next";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "20px",
  },
};
type TMinerStart = {
  isOpen: boolean;
  onCloseModal?: () => void;
};
export const MinerStart = ({ isOpen, onCloseModal }: TMinerStart) => {
  const { t } = useTranslation();

  return (
    <Modal isOpen={isOpen} style={customStyles}>
      <SMinerStart>
        <div className="container">
          <div className="header">{t("How to play")}</div>
          <div className="main">
            <Swiper
              navigation={{
                nextEl: ".button-next",
                prevEl: ".button-prev",
              }}
              allowTouchMove={true}
              modules={[Navigation]}
              className="my-swiper"
            >
              <SwiperSlide>
                <img src="/picture/png/minerSlide1.png" alt="" />
                <p>{t("Click on the square")}</p>
              </SwiperSlide>
              <SwiperSlide>
                <img src="/picture/png/minerSlide2.png" alt="" />

                <p>{t("When you find a bomb")}</p>
              </SwiperSlide>
              <SwiperSlide>
                <img src="/picture/png/minerSlide3.png" alt="" />
                <p>{t("The game will end")}</p>
              </SwiperSlide>
            </Swiper>

            <div className="btns-wrapper">
              <div className="button-prev"></div>
              <button onClick={onCloseModal}>{t("Play")}</button>
              <div className="button-next"></div>
            </div>
          </div>
        </div>
      </SMinerStart>
    </Modal>
  );
};
