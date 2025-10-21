import { useEffect, useState } from "react";
import { SMiner } from "./Miner.style";
import { MinerArea } from "./UI/MinerArea";
import { MinerHeader } from "./UI/MinerHeader";
import { MinerSettings } from "./UI/MinerSettings";
import {
  IStepMinerGameResponse,
  useCreateMinerGameMutation,
  useFinishMinerGameMutation,
} from "../../store/Api/minerGame";
import { useDispatch, useSelector } from "react-redux";
import { selectUserId } from "../../store/UserStore/userSelector";
import { MinerStatusGame } from "./MinerStatusGame";
import {
  selectMinerGame,
  selectMinerGameId,
  selectMinerPoint,
  setMinerGameId,
} from "../../store/GameStore/MinerGameSlice";
import {
  setMinerGameStatus,
  GameStatus,
} from "../../store/GameStore/MinerGameSlice";
import { useTranslation } from "react-i18next";
import { MinerStart } from "./MinerStart";
import { useNavigate } from "react-router-dom";

export const Miner = () => {
  const { t } = useTranslation();
  const [activeArea, setActive] = useState<boolean>(false);
  const [statusGame, setStatusGame] = useState({
    status: false,
    statusText: "",
  });
  const mineCount = useSelector(selectMinerPoint);
  const [currentField, setCurrentField] =
    useState<IStepMinerGameResponse | null>(null);
  const userId = useSelector(selectUserId);
  const dispatch = useDispatch();
  const [createGame, { data: gameData, isSuccess }] =
    useCreateMinerGameMutation();
  const [finishGame] = useFinishMinerGameMutation();
  const [isProcessing, setIsProcessing] = useState(false);
  const minerInfo = localStorage.getItem("minerInfo");
  const [instructions, setInstructions] = useState(false);
  const game = useSelector(selectMinerGame);
  const gameId = useSelector(selectMinerGameId);
  const navigate = useNavigate();
  useEffect(() => {
    if (!game) return;

    console.log("game обновилось", game);

    if (game?.is_finished) {
      game?.is_win
        ? setStatusGame({ status: true, statusText: t("Victory") })
        : setStatusGame({ status: true, statusText: t("Defeat") });
    }
  }, [game]);
  useEffect(() => {
    if (game?.field) {
      setCurrentField(game);
    }
  }, [game]);
  useEffect(() => {
    setCurrentField(null);
    if (gameData?.game_id) {
      dispatch(setMinerGameId(gameData.game_id));
    }
  }, [gameData]);
  const handleClick = () => {
    dispatch(setMinerGameStatus(GameStatus.STARTED));
    if (activeArea) {
      setActive(false);

      return;
    }

    // Если запускаем игру — создаем новую
    setActive(true);
    if (userId) {
      const payload = {
        user_id: userId,
        mines: mineCount,
      };
      createGame(payload);
    }
  };
  useEffect(() => {
    if (!minerInfo) {
      setInstructions(true);
    }
    dispatch(setMinerGameStatus(GameStatus.FINISHED));
    localStorage.setItem("minerInfo", JSON.stringify(true));
  }, []);

  const handleElementsOption = async (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (isProcessing) return;

    const target = e.target as HTMLElement;

    if (target.classList.contains("field")) {
      const row = Number(target.dataset.row);
      const column = Number(target.dataset.column);
      if (row !== undefined && column !== undefined && gameData?.game_id) {
        setIsProcessing(true);
        setIsProcessing(false);
      }
    }
  };
  const handleReplaceGame = () => {
    setStatusGame({ status: false, statusText: "" });
    setCurrentField(null);
    setActive(false);
    dispatch(setMinerGameId(""));
  };
  //При нажатие кнопка назад завершаем игру
  const handleFinishGame = async () => {
    console.log("Нажата кнопка назад");
    if (isSuccess) {
      try {
        const res = await finishGame({ game_id: gameId }).unwrap();
        console.log("Ответ от сервера:", res);
        if (res?.is_finished) {
          navigate("/");
        }
      } catch (e) {
        console.error("Ошибка завершения игры:", e);
      }
    } else {
      navigate("/");
    }
  };

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;

    tg.BackButton.show();
    tg.BackButton.onClick(handleFinishGame);

    return () => {
      tg.BackButton?.hide();
      tg.BackButton?.onClick(() => {});
    };
  }, [gameId]);

  return (
    <SMiner>
      <div className="wrapper">
        <MinerHeader
          repeatClick={handleReplaceGame}
          infoClick={() => setInstructions(true)}
          points={currentField?.points}
        />
        <div className="main">
          <MinerSettings
            btnText={!activeArea ? t("Start Game") : t("EndGame")}
            btnClick={handleClick}
            mineOption={!activeArea ? true : false}
          />
          <MinerArea
            isActive={!activeArea}
            fieldClick={handleElementsOption}
            fieldData={currentField?.field}
          />
        </div>
        {statusGame.status && (
          <MinerStatusGame
            repeatClick={handleReplaceGame}
            statusText={statusGame.statusText}
          />
        )}
      </div>

      <MinerStart
        isOpen={instructions}
        onCloseModal={() => {
          setInstructions(false);
        }}
      />
    </SMiner>
  );
};
