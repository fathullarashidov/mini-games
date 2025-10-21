import { useEffect, useState } from "react";
import bg1 from "/picture/bgc/TetrisBg1.png";
import bg2 from "/picture/bgc/TetrisBg2.png";
import bg3 from "/picture/bgc/TetrisBg3.png";
import bg4 from "/picture/bgc/TetrisBg4.png";
import bg5 from "/picture/bgc/TetrisBg5.png";
import {
  BackgroundWrapper,
  BackgroundImage,
  StartButtonWrapper,
} from "./TetrisPage.style";
import { useNavigate } from "react-router-dom";
import { Loader } from "../../components/Loader/Loader";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useTranslation } from "react-i18next";

const preloadImages = (imagePaths: string[]): Promise<void[]> => {
  return Promise.all(
    imagePaths.map((src) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve();
        img.onerror = () => reject();
      });
    })
  );
};
const images = [bg1, bg2, bg3, bg4, bg5];
const TetrisPageEnd = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleImages, setVisibleImages] = useState<number[]>([0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);
  const finalScore = useSelector((state: RootState) => state.game.finalScore);
  const { t } = useTranslation();
  useEffect(() => {
    console.log(finalScore);
  }, [finalScore]);

  const navigate = useNavigate();
  useEffect(() => {
    preloadImages(images)
      .then(() => {
        setIsImagesLoaded(true);
      })
      .catch((err) => {
        console.error("Ошибка при предзагрузке изображений:", err);
      });
  }, []);
  useEffect(() => {
    let timer: any;

    if (isAnimating && currentIndex < images.length - 1) {
      timer = setTimeout(() => {
        setVisibleImages((prev) => [...prev, currentIndex + 1]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, 205);

      return () => clearTimeout(timer);
    }

    if (currentIndex === images.length - 1) {
      // Сброс анимации после завершения
      setTimeout(() => {
        setIsAnimating(false);
        setCurrentIndex(0);
        setVisibleImages([0]);
      }, 200); // Задержка перед сбросом
    }
  }, [isAnimating, currentIndex]);

  if (!isImagesLoaded) {
    return <Loader />;
  }
  const handleStartAnimation = () => {
    if (!isAnimating) {
      setIsAnimating(true);

      setTimeout(() => {
        navigate("/game-screen");
      }, 1000);
    }
  };

  return (
    <BackgroundWrapper>
      {visibleImages.map((index) => (
        <BackgroundImage
          key={index}
          src={images[index]}
          isVisible={index === currentIndex}
          isAnimating={isAnimating}
        />
      ))}

      <StartButtonWrapper>
        {finalScore && (
          <h3>
            Ваш выйгрыш <br /> {finalScore} баллов
          </h3>
        )}
        <button onClick={handleStartAnimation}>{t("Again")}</button>
        <button
          onClick={() => {
            navigate("/", {
              state: { shouldRefetchUser: true },
            });
          }}
        >
          {t("Home")}
        </button>
      </StartButtonWrapper>
    </BackgroundWrapper>
  );
};

export default TetrisPageEnd;
