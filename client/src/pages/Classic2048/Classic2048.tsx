import { useEffect, useState, useCallback, useRef } from "react";
import { SClassic2048 } from "./Classic2048.style";
import { GameArea2048 } from "./components/GameArea2048";
import {
  useCreate2048Mutation,
  useGameFinish2048Mutation,
  useGameStep2048Mutation,
} from "../../store/Api/game2048";
import { useDispatch, useSelector } from "react-redux";
import { selectUserId } from "../../store/UserStore/userSelector";
import { SwipeHandler } from "./components/SwiperHanler";
import {
  select2048GameId,
  select2048GameStatus,
  setGame2048,
  setGame2048Status,
} from "../../store/GameStore/game2048Slice";
import { FinishGame } from "./FinishGame";
import { useNavigate } from "react-router-dom";
import { Timer } from "../../components/UI/Timer/Timer";
import { GameStatus } from "../../store/GameStore/MinerGameSlice";
import { Classic2048Info } from "./Classic2048Info";
import { useMoneyMask } from "../../hooks/useMoneyMask";
import { useHeaderOffsetFromStorage } from "../../hooks/useTelegramTopPadding";

const WINNING_TILE = 2048;
const TIMER_DURATION = 5;

export const Classic2048 = () => {
  const [currentField, setCurrentField] = useState<number[][] | undefined>();
  const [score, setScore] = useState(0);
  const [isFinish, setIsFinish] = useState(false);
  const [isDefeat, setIsDefeat] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [, setIsTimeout] = useState(false);
  const [makeGameStep, { data: stepData }] = useGameStep2048Mutation(); // Исправлено здесь
  const [instructions, setInstructions] = useState(false);

  const [createGame] = useCreate2048Mutation();
  const [finishGame] = useGameFinish2048Mutation();

  const dispatch = useDispatch();
  const userId = useSelector(selectUserId);
  const game_id = useSelector(select2048GameId);
  const gameStatus = useSelector(select2048GameStatus);
  const navigate = useNavigate();
  const { formatWithSpaces } = useMoneyMask();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const preventTouchMove = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };

    el.addEventListener("touchmove", preventTouchMove, { passive: false });

    return () => {
      el.removeEventListener("touchmove", preventTouchMove);
    };
  }, []);
  const checkVictory = useCallback((board: number[][]) => {
    return board.some((row) => row.some((cell) => cell === WINNING_TILE));
  }, []);

  useEffect(() => {
    const hasSeenInstructions = localStorage.getItem("classic2048");

    if (!hasSeenInstructions) {
      setInstructions(true);
      localStorage.setItem("classic2048", JSON.stringify(true));
    }
  }, []);

  useEffect(() => {
    if (!userId) return;

    const initGame = async () => {
      try {
        const data = await createGame({ user_id: userId }).unwrap();
        dispatch(setGame2048(data));
        dispatch(setGame2048Status(GameStatus.STARTED));
        setCurrentField(data.board);
      } catch (err) {
        setError("Не удалось создать игру");
        console.error("Game creation error:", err);
      }
    };

    initGame();
  }, [userId, createGame, dispatch]);

  useEffect(() => {
    if (!stepData?.board) return;
    setCurrentField(stepData.board);
    setScore(stepData.points);

    if (checkVictory(stepData.board)) {
      setIsFinish(true);
      dispatch(setGame2048Status(GameStatus.FINISHED));
    }
    if (stepData?.is_finished) {
      setIsDefeat(true);
      dispatch(setGame2048Status(GameStatus.FINISHED));
    }
  }, [stepData, checkVictory, dispatch]);

  const handleTimeExpired = () => {
    setIsTimeout(true);
    setIsDefeat(true);
    dispatch(setGame2048Status(GameStatus.FINISHED));
  };
  const handleRestartGame = useCallback(async () => {
    if (!userId) return;

    try {
      setIsFinish(false);
      setIsDefeat(false);
      setIsTimeout(false);
      setError(null);
      const data = await createGame({ user_id: userId }).unwrap();
      dispatch(setGame2048(data));
      dispatch(setGame2048Status(GameStatus.STARTED));
      setCurrentField(data.board);
      setScore(0);
    } catch (err) {
      setError("Не удалось перезапустить игру");
      console.error("Game restart error:", err);
    }
  }, [userId, createGame, dispatch]);

  const handleSwipe = useCallback(
    async (direction: any) => {
      if (!game_id) return;

      try {
        await makeGameStep({ game_id, direction }).unwrap();
      } catch (err) {
        setError("Не удалось сделать ход");
        console.error("Game step error:", err);
      }
    },
    [game_id, makeGameStep]
  );

  if (error) {
    return (
      <SClassic2048 ref={containerRef}>
        <div className="error-message">{error}</div>
        <button onClick={handleRestartGame}>Попробовать снова</button>
      </SClassic2048>
    );
  }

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
      const res = await finishGame({ game_id: game_id }).unwrap();
      console.log("Ответ от сервера:", res);
      if (res?.is_finished) {
        navigate("/");
      }
    } catch (e) {
      console.error("Ошибка завершения игры:", e);
    }
  };
  const paddingTop = useHeaderOffsetFromStorage();

  return (
    <div style={{ paddingTop: paddingTop }}>
      <SClassic2048>
        <SwipeHandler
          onSwipeUp={() => handleSwipe("up")}
          onSwipeDown={() => handleSwipe("down")}
          onSwipeLeft={() => handleSwipe("left")}
          onSwipeRight={() => handleSwipe("right")}
        >
          <div className="header">
         
            <Timer
              className="timer"
              gameStatus={gameStatus}
              time={TIMER_DURATION}
              onExpire={handleTimeExpired}
            />
            <div className="logo">
              <img
                className="gameInfo"
                onClick={() => {
                  setInstructions(true);
                }}
                alt="question_mark"
                src="/picture/svg/questionMark.svg"
              />
              2048
            </div>
            <div className="score">
              <p className="title">Очки</p>
              <p className="subtitle">{formatWithSpaces(score)}</p>
            </div>
          </div>
          <GameArea2048 gameArray={currentField} />
        </SwipeHandler>

        {isFinish && (
          <FinishGame
            backClick={() =>
              navigate("/", {
                state: { shouldRefetchUser: true },
              })
            }
            restartClick={handleRestartGame}
            text="Победа"
          />
        )}
        {isDefeat && (
          <FinishGame
            backClick={() =>
              navigate("/", {
                state: { shouldRefetchUser: true },
              })
            }
            restartClick={handleRestartGame}
            text="Проигрыш"
          />
        )}
        {instructions && (
          <Classic2048Info
            isOpen={instructions}
            onCloseModal={() => setInstructions(false)}
          />
        )}
      </SClassic2048>
    </div>
  );
};
