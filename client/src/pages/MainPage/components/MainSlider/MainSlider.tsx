import { SMainSlider } from "./MainSlider.style";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Pagination } from "swiper/modules";
import { Trans } from "react-i18next";
interface MainSliderProps {
  images?: string[];
  clickADS: () => void;
  slideBg?: string;
}

export const MainSlider = ({
  images,
  slideBg = "",
  clickADS,
}: MainSliderProps) => {
  return (
    <SMainSlider $swiperSlideBg={slideBg}>
      <div className="closeSlider" onClick={clickADS}>
        <img src="/picture/svg/close.svg" alt="" />
      </div>
      <Swiper
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="my-swiper"
      >
        {images ? (
          images.map((image, index) => (
            <SwiperSlide key={index}>
              <img src={image} alt={`Slide ${index + 1}`} />
            </SwiperSlide>
          ))
        ) : (
          <>
            <SwiperSlide>
              <div className="black">
                <h3>
                  <Trans i18nKey="banner" />
                </h3>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="black">
                <h3>
                  <Trans i18nKey="banner" />
                </h3>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="black">
                <h3>
                  <Trans i18nKey="banner" />
                </h3>
              </div>
            </SwiperSlide>
          </>
        )}
      </Swiper>
    </SMainSlider>
  );
};
