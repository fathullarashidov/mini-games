interface ICell {
  value: number | string;
  keyValue: string;
}

export const Cell = ({ value, keyValue }: ICell) => {
  const getCellClass = (val: number | string) => {
    if (typeof val !== "number") return "cell";
    return `cell cell${val}`;
  };

  return (
    <div key={keyValue} className={getCellClass(value)}>
      {value !== 0 && value !== "" ? value : ""}
    </div>
  );
};
