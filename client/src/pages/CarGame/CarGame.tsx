import { useEffect, useRef, useState } from "react";
import "./CarGame.css";

interface EnemyCar {
  id: number;
  lane: number; // 0-3 (4 колонки)
  position: number; // позиция по Y (в %)
  speed: number; // скорость движения
}

const CarGame = () => {
  const [sliderValue, setSliderValue] = useState(50); // 0–100
  const [containerWidth, setContainerWidth] = useState(0);
  const [enemyCars, setEnemyCars] = useState<EnemyCar[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const gameLoopRef = useRef<number>(0);
  const lastCarSpawnTime = useRef<number>(0);
  const nextCarId = useRef<number>(0);

  // Константы для размеров машинок
  const CAR_WIDTH = 50;
  const CAR_HEIGHT = 70;
  const PLAYER_BOTTOM_POSITION = 20; // px от низа
  const LANE_COUNT = 4;

  // Измеряем ширину контейнера
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth - CAR_WIDTH);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Запуск и остановка игры
  useEffect(() => {
    startGame();
    return () => stopGame();
  }, []);

  const startGame = () => {
    setGameOver(false);
    setScore(0);
    setEnemyCars([]);
    nextCarId.current = 0;
    lastCarSpawnTime.current = 0;
    gameLoopRef.current = window.requestAnimationFrame(gameLoop);
  };

  const stopGame = () => {
    if (gameLoopRef.current) {
      window.cancelAnimationFrame(gameLoopRef.current);
    }
  };

  const gameLoop = (timestamp: number) => {
    if (gameOver) return;

    // Генерация машинок
    if (enemyCars.length < 2 && timestamp - lastCarSpawnTime.current > 1000) {
      spawnEnemyCar();
      lastCarSpawnTime.current = timestamp;
    }

    // Движение машинок и проверка столкновений
    setEnemyCars((prevCars) => {
      const movedCars = prevCars.map((car) => ({
        ...car,
        position: car.position + car.speed,
      }));

      // Проверка столкновений
      const playerLane = Math.floor((sliderValue / 100) * LANE_COUNT);
      const collision = movedCars.some((car) => {
        return (
          car.lane === playerLane &&
          isColliding(car.position, PLAYER_BOTTOM_POSITION, CAR_HEIGHT)
        );
      });

      if (collision) {
        setGameOver(true);
        stopGame();
        return movedCars; // или [] если хотим сразу убрать все машинки
      }

      // Удаляем машинки, которые уехали за экран
      const newCars = movedCars.filter((car) => car.position < 100);
      setScore((prev) => prev + (prevCars.length - newCars.length));

      return newCars;
    });

    gameLoopRef.current = window.requestAnimationFrame(gameLoop);
  };

  // Проверка столкновения между машинками
  const isColliding = (
    enemyPosition: number, // % от верха
    playerBottomPosition: number, // px от низа
    carHeight: number // px
  ) => {
    const gameContainerHeight = containerRef.current?.offsetHeight || 500;
    const playerTopPosition =
      gameContainerHeight - playerBottomPosition - carHeight;
    const playerPositionPercent =
      (playerTopPosition / gameContainerHeight) * 100;

    // Высота машинки в процентах
    const carHeightPercent = (carHeight / gameContainerHeight) * 100;

    // Проверяем пересечение по вертикали
    return (
      enemyPosition + carHeightPercent >= playerPositionPercent &&
      enemyPosition <= playerPositionPercent + carHeightPercent
    );
  };

  const spawnEnemyCar = () => {
    const lane = Math.floor(Math.random() * LANE_COUNT);
    const speed = 0.5 + Math.random() * 1.5;

    setEnemyCars((prevCars) => [
      ...prevCars,
      {
        id: nextCarId.current++,
        lane,
        position: 0,
        speed,
      },
    ]);
  };

  const carPosition = (sliderValue / 100) * containerWidth;
  const lanePositions = Array.from(
    { length: LANE_COUNT },
    (_, i) =>
      (i / LANE_COUNT) * containerWidth +
      (containerWidth / LANE_COUNT - CAR_WIDTH) / 2
  );

  return (
    <div className="carContainer">
      <div className="game-container" ref={containerRef}>
        {/* Игрок */}
        <div
          className="car player-car"
          style={{
            transform: `translateX(${carPosition}px)`,
            bottom: `${PLAYER_BOTTOM_POSITION}px`,
           
          }}
        />

        {/* Вражеские машинки */}
        {enemyCars.map((car) => (
          <div
            key={car.id}
            className="car enemy-car"
            style={{
              transform: `translateX(${lanePositions[car.lane]}px)`,
              top: `${car.position}%`,
             
            }}
          />
        ))}

        {/* Дорожная разметка */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="road-mark" style={{ top: `${i * 5}%` }} />
        ))}

        <input
          type="range"
          step="1"
          min="0"
          max="100"
          value={sliderValue}
          onInput={(e) =>
            !gameOver && setSliderValue(Number(e.currentTarget.value))
          }
          className="range-slider"
          disabled={gameOver}
        />

        <div className="score">Score: {score}</div>

        {gameOver && (
          <div className="game-over">
            <h2>Game Over!</h2>
            <p>Your score: {score}</p>
            <button onClick={startGame}>Play Again</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarGame;
