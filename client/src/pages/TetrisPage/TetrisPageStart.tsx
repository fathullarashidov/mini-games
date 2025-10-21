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
import { useTranslation } from "react-i18next";
import { useTelegramBackButton } from "../../hooks/useTelegramBackButton";

const images = [bg1, bg2, bg3, bg4, bg5];

const preloadImages = (imagePaths: string[]): Promise<void[]> => {
  return Promise.all(
    imagePaths.map(
      (src) =>
        new Promise<void>((resolve, reject) => {
          const img = new Image();
          img.src = src;
          img.onload = () => resolve();
          img.onerror = (err) => {
            console.error("Не удалось загрузить изображение:", src);
            reject(err);
          };
        })
    )
  );
};

const TetrisPageStart = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleImages, setVisibleImages] = useState<number[]>([0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isReady, setIsReady] = useState(false); // заменяем isImagesLoaded
  const {t}= useTranslation()
  const navigate = useNavigate();
  useTelegramBackButton("/")
  useEffect(() => {
    const preload = async () => {
      try {
        await preloadImages(images);
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready; // если используешь web fonts
        }
        setIsReady(true);
      } catch (err) {
        console.error("Ошибка при подготовке ресурсов:", err);
      }
    };
    preload();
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
      setTimeout(() => {
        setIsAnimating(false);
        setCurrentIndex(0);
        setVisibleImages([0]);
      }, 200);
    }
  }, [isAnimating, currentIndex]);

  const handleStartAnimation = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        navigate("/game-screen");
      }, 1000);
    }
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };

  // Показываем загрузчик до полной готовности
  if (!isReady) {
    return <Loader />;
  }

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
        <button onClick={handleStartAnimation}>{t("Start game")}</button>
        <button onClick={handleGoBack}>{t("Return to home")}</button>
      </StartButtonWrapper>
    </BackgroundWrapper>
  );
};

export default TetrisPageStart;
