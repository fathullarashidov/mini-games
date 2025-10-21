import { useEffect, useState } from "react";
import { useTimer } from "react-timer-hook";
import { MinerStatusGame } from "../../../pages/MinerGame/MinerStatusGame";
import { GameStatus } from "../../../store/GameStore/MinerGameSlice";

interface ITimer {
  time: number;
  className?: string;
  gameStatus?: GameStatus;
  onExpire?: () => void; // 👈 добавляем
  repeatClick?: () => void;
}

export const Timer = ({
  time,
  className,
  gameStatus,
  onExpire,
  repeatClick,
}: ITimer) => {
  const expiredTime = new Date();
  const [expired, setExpired] = useState(false);
  const { seconds, minutes, restart } = useTimer({
    expiryTimestamp: expiredTime,
    autoStart: false,
    onExpire: () => {
      setExpired(true);
      onExpire?.(); // 👈 вызываем переданную функцию
    },
  });

  useEffect(() => {
    if (gameStatus === GameStatus.STARTED) {
      const newTime = new Date();
      newTime.setMinutes(newTime.getMinutes() + time);
      restart(newTime, true);
      setExpired(false);
    } else if (gameStatus === GameStatus.FINISHED) {
      const zeroTime = new Date();
      restart(zeroTime, false);
    }
  }, [gameStatus]);

  return (
    <div className={className}>
      <p>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </p>
      {expired && (
        <MinerStatusGame
          statusText="Время вышло"
          repeatClick={() => {
            setExpired(false);
            repeatClick?.();
          }}
        />
      )}
    </div>
  );
};
