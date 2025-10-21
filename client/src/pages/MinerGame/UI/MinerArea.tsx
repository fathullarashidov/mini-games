import { useEffect, useRef, useState } from "react";
import { SMinerArea } from "../Miner.style";
import Cell from "./Cell";

interface IMinerArea {
  fieldClick?: (e: any) => void;
  isActive: boolean;
  fieldData: any;
}

export const MinerArea = ({ fieldClick, fieldData, isActive }: IMinerArea) => {
  const fieldContainerRef = useRef<HTMLDivElement>(null);
  const prevFieldRef = useRef<any[][]>([]);
  const [cells, setCells] = useState<any[]>([]);
  useEffect(() => console.log(fieldData), [fieldData]);
  useEffect(() => {
    const newCells: any[] = [];

    for (let i = 0; i < 80; i++) {
      const row = Math.floor(i / 8);
      const column = i % 8;
      const cellValue = fieldData?.[row]?.[column];
      const prevValue = prevFieldRef.current?.[row]?.[column];

      // Только если значение изменилось
      if (cellValue !== prevValue || !prevFieldRef.current?.[row]) {
        newCells[i] = (
          <Cell
            key={`${row}-${column}`}
            row={row}
            column={column}
            value={cellValue}
            isActive={isActive}
          />
        );
      } else {
        newCells[i] = cells[i];
      }
    }

    // Обновляем кэш поля
    prevFieldRef.current = fieldData;
    setCells(newCells);
  }, [fieldData]);

  return (
    <SMinerArea className="rounded">
      <div
        className="gameField"
        onPointerDown={fieldClick}
        ref={fieldContainerRef}
      >
        {cells}
      </div>
    </SMinerArea>
  );
};
