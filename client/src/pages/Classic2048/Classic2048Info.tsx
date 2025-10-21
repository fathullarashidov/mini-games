import Modal from "react-modal";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Navigation } from "swiper/modules";
import { useTranslation } from "react-i18next";
import { SClassic2048Info } from "./Classic2048.style";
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
type TClassic2048Info = {
  isOpen: boolean;
  onCloseModal?: () => void;
};
export const Classic2048Info = ({ isOpen, onCloseModal }: TClassic2048Info) => {
  const { t } = useTranslation();
  return (
    <Modal isOpen={isOpen} style={customStyles}>
      <SClassic2048Info>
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
              <img src="/picture/png/classic2048info1.png" alt="" />
              <p>
                Игровое поле состоит из квадратов с числами (2, 4, 8 и т.д.).
                Чтобы сделать ход, сдвиньте все плитки в одну из сторон: вверх,
                вниз, влево или вправо. Если при сдвиге две одинаковые плитки
                сталкиваются, они объединяются в одну, а число на новой плитке
                удваивается.
              </p>
            </SwiperSlide>
            <SwiperSlide>
            <img src="/picture/png/classic2048info2.png" alt="" />

              <p>
                Вы выигрываете, когда получаете плитку с числом 2048. Чем больше
                плиток вы объединяете, тем выше становится ваш счёт. Но
                достигнуть 2048 — непросто: поле быстро заполняется, а
                свободного места становится всё меньше.
                <br />
                Постарайтесь держать самые большие числа в одном углу, это
                поможет лучше контролировать поле.
              </p>
            </SwiperSlide>
            <SwiperSlide>
            <img src="/picture/png/classic2048info2.png" alt="" />
              <p>
                После каждого хода на поле появляется новая плитка (обычно 2 или
                4). Если все клетки заняты и вы не можете сделать ни одного
                объединения, игра завершается.
                <br />В этом случае вы проигрываете и сможете начать заново,
                чтобы попробовать улучшить свой результат.
              </p>
            </SwiperSlide>
          </Swiper>
          <div className="btns-wrapper">
            <div className="button-prev"></div>
            <button onClick={onCloseModal}>{t("Play")}</button>
            <div className="button-next"></div>
          </div>
        </div>
      </SClassic2048Info>
    </Modal>
  );
};
