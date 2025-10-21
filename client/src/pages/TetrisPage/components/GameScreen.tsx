import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { SGameScreen } from "./ZombieGame.style";
import { GameArea, Lane } from "./ZombieGame.style";
import { ZombiMan } from "./ZombiItem/ZombiMan";
import { ZombiWoman } from "./ZombiItem/ZombieWoman";
import { ZombiDisco } from "./ZombiItem/ZombieDisco";
import { ZombieBlood } from "./ZombiItem/ZombieBlood";
import {
  decrementTime,
  endGame,
  moveZombies,
  removeZombie,
  resetGame,
  setFinalScore,
  setGameId,
  setZombies,
  spawnNextZombies,
  updateScore,
  updateZombie,
} from "../../../store/GameStore/ZombiGameSlice";
import { ZombiCoin } from "./ZombiItem/ZombieCoin";
import { RootState, AppDispatch } from "../../../store/store";
import { ZombiPoints } from "./ZombiItem/ZombiPoints";
import { ZombiGiant } from "./ZombiItem/ZombieGiant";
import {
  useCreateZombiGameMutation,
  useKillZombiMutation,
  useEndZombiGameMutation,
} from "../../../store/Api/zombieGameApi";
import { IZombieItem } from "../../../store/Api/types";
import {
  selectUserId,
  selectZombiGameId,
} from "../../../store/UserStore/userSelector";
import { BackgroundWrapper, BackgroundImage } from "../TetrisPage.style";

// Импортируем изображения для анимации фона
import bg1 from "/picture/bgc/TetrisBg1.png";
import bg2 from "/picture/bgc/TetrisBg2.png";
import bg3 from "/picture/bgc/TetrisBg3.png";
import bg4 from "/picture/bgc/TetrisBg4.png";
import bg5 from "/picture/bgc/TetrisBg5.png";
import { useMoneyMask } from "../../../hooks/useMoneyMask";

const images = [bg5, bg4, bg3, bg2, bg1];
const LANE_COUNT = 6;

// Функция предзагрузки изображений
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

export interface GameZombie extends IZombieItem {
  lane: number;
  position: number;
  clicks: number;
}

export interface CoinAnimation {
  id: number;
  zombieId: number;
  lane: number;
  position: number;
}

export interface PointsAnimation {
  id: number;
  zombieId: number;
  lane: number;
  position: number;
  points: number;
  type: "normal" | "disco" | "girl" | "giant";
}

export interface BloodAnimation {
  id: number;
  zombieId: number;
  lane: number;
  position: number;
}

const GameScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const userId = useSelector(selectUserId);
  const navigate = useNavigate();

  const { zombies, score, timeLeft, isGameRunning, gameId } = useSelector(
    (state: RootState) => state.game
  );

  const [createGame] = useCreateZombiGameMutation();
  const [killZombie] = useKillZombiMutation();
  const [endGameApi] = useEndZombiGameMutation();

  const [isVolumeImage, setIsVolumeImage] = useState(true);
  const [coins, setCoins] = useState<CoinAnimation[]>([]);
  const [pointsAnimations, setPointsAnimations] = useState<PointsAnimation[]>(
    []
  );
  const [bloodAnimations, setBloodAnimations] = useState<BloodAnimation[]>([]);

  // Состояния для анимации фона
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleImages, setVisibleImages] = useState<number[]>([0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [, setIsImagesLoaded] = useState(false);
  const [showGameContent, setShowGameContent] = useState(true);

  const lastTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number>(0);
  const lastSecondRef = useRef<number>(0);
  const allZombies = useSelector((state: RootState) => state.game.allZombies);
  const game_id = useSelector(selectZombiGameId);
  const user_id = useSelector(selectUserId);

  const { formatWithSpaces } = useMoneyMask();
  const [finishGame] = useEndZombiGameMutation();

  //При нажатие кнопка назад завершаем игру
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;

    tg.BackButton.show();
    tg.BackButton.onClick(handleFinishGame);

    return () => {
      tg.BackButton?.hide();
      tg.BackButton?.onClick(() => {});
    };
  }, [game_id]);

  const handleFinishGame = async () => {
    console.log("Нажата кнопка назад");
    try {
      const res = await finishGame({
        game_id: game_id!,
        user_id: user_id,
      }).unwrap();
      console.log("Ответ от сервера:", res);
      if (res?.is_finished) {
        navigate("/");
      }
    } catch (e) {
      console.error("Ошибка завершения игры:", e);
    }
  };

  // Предзагрузка изображений для анимации
  useEffect(() => {
    preloadImages(images)
      .then(() => {
        setIsImagesLoaded(true);
      })
      .catch((err) => {
        console.error("Ошибка при предзагрузке изображений:", err);
      });
  }, []);

  // Логика анимации фона
  useEffect(() => {
    let timer: any;

    if (isAnimating && currentIndex < images.length - 1) {
      timer = setTimeout(() => {
        setVisibleImages((prev) => [...prev, currentIndex + 1]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, 205);

      return () => clearTimeout(timer);
    }

    if (currentIndex === images.length - 1 && isAnimating) {
      // Когда анимация завершена, делаем навигацию
      setTimeout(() => {
        setIsAnimating(false);
        setCurrentIndex(0);
        setVisibleImages([0]);
        navigate("/game-over");
      }, 200);
    }
  }, [isAnimating, currentIndex, navigate]);

  // Инициализация игры
  useEffect(() => {
    const startGame = async () => {
      try {
        resetGameState(); // Сначала сбрасываем состояние
        const response = await createGame(userId).unwrap();
        dispatch(setGameId(response.game.game_id));
        dispatch(setZombies(response.zombies));
      } catch (error) {
        console.error("Failed to start game:", error);
      }
    };

    startGame();

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  const resetGameState = () => {
    setCoins([]);
    setPointsAnimations([]);
    setBloodAnimations([]);
    setIsVolumeImage(true);
    setShowGameContent(true);
    cancelAnimationFrame(animationFrameRef.current);
    lastTimeRef.current = null;
    lastSecondRef.current = 0;
    dispatch(resetGame());
    dispatch(setZombies([]));
  };

  const handleZombieClick = async (id: number) => {
    if (!isGameRunning || !gameId) return;

    const clickedZombie = zombies.find((z) => z.id === id);
    if (!clickedZombie) return;

    const updatedZombie = {
      ...clickedZombie,
      clicks: clickedZombie.clicks + 1,
    };

    // Добавляем анимацию крови для гиганта при каждом клике
    if (clickedZombie.name === "Зомби-гигант") {
      const newBlood: BloodAnimation = {
        id: Date.now(),
        zombieId: id,
        lane: clickedZombie.lane || 0,
        position: clickedZombie.position || 0,
      };
      setBloodAnimations((prev) => [...prev, newBlood]);

      setTimeout(() => {
        setBloodAnimations((prev) => prev.filter((b) => b.id !== newBlood.id));
      }, 500);
    }

    const isKilled = updatedZombie.clicks >= updatedZombie.required_clicks;

    if (isKilled) {
      dispatch(removeZombie(id));

      const newCoin: CoinAnimation = {
        id: Date.now(),
        zombieId: id,
        lane: clickedZombie.lane || 0,
        position: clickedZombie.position || 0,
      };
      setCoins((prev) => [...prev, newCoin]);

      const newPoints: PointsAnimation = {
        id: Date.now() + 1,
        zombieId: id,
        lane: clickedZombie.lane || 0,
        position: clickedZombie.position || 0,
        points: clickedZombie.points,
        type: clickedZombie.name as "normal" | "disco" | "girl" | "giant",
      };
      setPointsAnimations((prev) => [...prev, newPoints]);

      setTimeout(() => {
        setCoins((prev) => prev.filter((c) => c.id !== newCoin.id));
        setPointsAnimations((prev) =>
          prev.filter((p) => p.id !== newPoints.id)
        );
      }, 1200);

      dispatch(updateScore(clickedZombie.points));

      try {
        await killZombie({
          user_id: userId,
          game_id: gameId,
          zombie_id: id,
        }).unwrap();
      } catch (error) {
        console.error("Failed to kill zombie:", error);
      }
    } else {
      dispatch(updateZombie(updatedZombie));
    }
  };

  useEffect(() => {
    if (!isGameRunning) return;

    let lastTime = performance.now();
    let lastSecond = lastTime;
    let animationFrameId: number;

    const gameLoop = (timestamp: number) => {
      if (timestamp - lastTime > 30) {
        dispatch(moveZombies());
        lastTime = timestamp;
      }

      if (timestamp - lastSecond >= 1000) {
        dispatch(decrementTime());
        dispatch(spawnNextZombies());
        lastSecond = timestamp;
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [dispatch, isGameRunning, allZombies.length]);

  // Завершение игры
  useEffect(() => {
    if (timeLeft <= 0 && isGameRunning && gameId) {
      const endGameHandler = async () => {
        try {
          await endGameApi({
            user_id: userId,
            game_id: game_id as string,
          });
          dispatch(setFinalScore(score));
          dispatch(endGame());
          resetGameState();

          // Запускаем анимацию вместо прямой навигации
          setShowGameContent(false);
          setIsAnimating(true);
        } catch (error) {
          console.error("Failed to end game:", error);
        }
      };

      endGameHandler();
    }
  }, [timeLeft, isGameRunning, dispatch, navigate, score, gameId, userId]);

  const renderZombie = (zombie: GameZombie) => {
    const baseSize = zombie.name === "giant" ? 150 : 100;
    const isDisappearing = zombie.position >= 100;

    const zombieProps = {
      onClick: () => handleZombieClick(zombie.id),
      size: baseSize,
      style: {
        top: `${zombie.position}%`,
        left: "0",
        width: "100%",
        height: `${baseSize}px`,
        zIndex: zombie.id,
        position: "absolute" as const,
        transform: "translateY(-50%)",
        pointerEvents: "auto" as const,
        cursor: "pointer" as const,
        transition: "transform 0.1s, opacity 0.3s",
        opacity: isDisappearing ? 0 : 1,
      },
    };

    switch (zombie.name) {
      case "Обычный зомби":
        return <ZombiMan {...zombieProps} />;
      case "Зомби с дискошаром":
        return <ZombiDisco {...zombieProps} />;
      case "Зомби-девушка":
        return <ZombiWoman {...zombieProps} />;
      case "Зомби-гигант":
        return <ZombiGiant {...zombieProps} />;
      default:
        return <ZombiMan {...zombieProps} />;
    }
  };
  useEffect(() => {
    const handler = () => {
      if (isGameRunning && gameId) {
        endGameApi({ user_id: userId, game_id: gameId });
      }
    };

    // Telegram WebApp event
    window.Telegram?.WebApp?.onEvent("web_app_close", handler);

    // Browser/tab/window close event
    window.addEventListener("beforeunload", handler);

    return () => {
      window.Telegram?.WebApp?.offEvent("web_app_close", handler);
      window.removeEventListener("beforeunload", handler);
    };
  }, [isGameRunning, gameId, userId]);
  return (
    <BackgroundWrapper>
      <div className="container">
        {/* Анимированный фон */}
        {visibleImages.map((index) => (
          <BackgroundImage
            key={index}
            src={images[index]}
            isVisible={index === currentIndex}
            isAnimating={isAnimating}
          />
        ))}

        {/* Игровой контент */}
        {showGameContent && (
          <SGameScreen>
            <div className="timer">{timeLeft}s</div>
            <div className="right">
              <div className="scoreWrapper">💰 {formatWithSpaces(score)}</div>
              <img
                className="volume"
                onClick={() => setIsVolumeImage((prev) => !prev)}
                src={
                  isVolumeImage
                    ? "/picture/svg/volumeON.svg"
                    : "/picture/svg/volumeOFF.svg"
                }
                alt=""
              />
            </div>

            <GameArea>
              {Array.from({ length: LANE_COUNT }).map((_, laneIndex) => (
                <Lane key={laneIndex} style={{ position: "relative" }}>
                  {coins
                    .filter((coin) => coin.lane === laneIndex)
                    .map((coin) => (
                      <div
                        key={coin.id}
                        style={{
                          position: "absolute",
                          top: `${coin.position}%`,
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          zIndex: 1000,
                          pointerEvents: "none",
                        }}
                      >
                        <ZombiCoin />
                      </div>
                    ))}

                  {pointsAnimations
                    .filter((points) => points.lane === laneIndex)
                    .map((points) => (
                      <div
                        key={points.id}
                        style={{
                          position: "absolute",
                          top: `${points.position}%`,
                          left: "60%",
                          transform: "translate(-50%, -50%)",
                          zIndex: 1001,
                        }}
                      >
                        <ZombiPoints
                          points={points.points}
                          type={points.type}
                        />
                      </div>
                    ))}

                  {bloodAnimations
                    .filter((blood) => blood.lane === laneIndex)
                    .map((blood) => (
                      <div
                        key={blood.id}
                        style={{
                          position: "absolute",
                          top: `${blood.position}%`,
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          zIndex: 999,
                          pointerEvents: "none",
                        }}
                      >
                        <ZombieBlood />
                      </div>
                    ))}

                  {zombies
                    .filter((z) => z.lane === laneIndex)
                    .sort((a, b) => a.position - b.position)
                    .filter((zombie, index, array) => {
                      if (index === 0) return true;
                      const prevZombie = array[index - 1];
                      return (
                        Math.abs(zombie.position - prevZombie.position) > 5
                      );
                    })
                    .map((zombie) => (
                      <div
                        key={zombie.id}
                        style={{
                          position: "absolute",
                          top: `${zombie.position || 0}%`,
                          left: 0,
                          width: "100%",
                          transform: "translateY(-50%)",
                          transition: "top 0.1s ease-out",
                          willChange: "transform",
                        }}
                      >
                        {renderZombie(zombie)}
                      </div>
                    ))}
                </Lane>
              ))}
            </GameArea>
          </SGameScreen>
        )}
      </div>
    </BackgroundWrapper>
  );
};

export default React.memo(GameScreen);
