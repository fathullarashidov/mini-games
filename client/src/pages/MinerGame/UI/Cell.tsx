import React, { useState, useRef, useEffect } from "react";
import { useStepMinerGameMutation } from "../../../store/Api/minerGame";
import { useDispatch, useSelector } from "react-redux";
import {
  selectMinerGameId,
  setMinerGame,
} from "../../../store/GameStore/MinerGameSlice";
interface ICell {
  row: number;
  column: number;
  value: string | number;
  isActive: boolean;
}

const Cell = React.memo(
  ({ row, column, value, isActive }: ICell) => {
    const [showMenu, setShowMenu] = useState(false);
    const gameId = useSelector(selectMinerGameId);
    const [gameStep] = useStepMinerGameMutation();
    const dispatch = useDispatch();

    const holdTime = 500;
    const timerRef = useRef<number | null>(null);
    const isLongPress = useRef(false);

    // Сброс флажка при новой игре
    useEffect(() => {
      setShowMenu(false);
      console.log(showMenu);
    }, [gameId]);

    const handleLongPress = () => {
      isLongPress.current = true;
      setShowMenu((prev) => !prev);
    };

    const startPress = () => {
      isLongPress.current = false;
      timerRef.current = window.setTimeout(handleLongPress, holdTime);
    };

    const cancelPress = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
    const clickedRef = useRef(false);
    const handleClick = () => {
      cancelPress();

      if (isLongPress.current || clickedRef.current || showMenu) return;

      clickedRef.current = true;

      const payload = {
        game_id: gameId,
        row,
        column,
      };

      gameStep(payload).then((res) => {
        if ("data" in res && res.data?.field) {
          dispatch(setMinerGame(res.data));
        }
        clickedRef.current = false;
      });
    };

    let displayValue = "";
    if (value === "M") {
      displayValue = "💣";
    } else if (value !== undefined && value !== "" && value !== 0) {
      displayValue = String(value);
    }

    return (
      <button
        className={`field ${value === "" || isActive ? "active" : ""} ${
          showMenu ? "flag" : ""
        }`}
        data-row={row}
        data-column={column}
        onMouseDown={startPress}
        onMouseUp={handleClick}
        onMouseLeave={cancelPress}
        onTouchStart={startPress}
        onTouchEnd={handleClick}
        onTouchMove={cancelPress}
      >
        {displayValue}
      </button>
    );
  },
  (prev, next) => prev.value === next.value
);

export default Cell;
