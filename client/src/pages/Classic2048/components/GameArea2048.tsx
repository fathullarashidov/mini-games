import { SGameArea2048 } from "../Classic2048.style";
import { Cell } from "./Cell";

interface IGameArea2048Props {
  gameArray?: number[][];
}

export const GameArea2048 = ({ gameArray }: IGameArea2048Props) => {
  const getBackgroundColor = (value: number) => {
    if (value >= 256) return "#edcc61";
    if (value >= 128) return "#f67c5f";
    if (value >= 64) return "#f65e3b";
    return "#bbada0"; // дефолт
  };

  const maxValue = Math.max(...(gameArray?.flat() || [0]));

  return (
    <SGameArea2048 bgColor={getBackgroundColor(maxValue)}>
      {gameArray?.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            keyValue={`${rowIndex}-${colIndex}`}
            value={cell > 0 ? cell : ""}
          />
        ))
      )}
    </SGameArea2048>
  );
};
