import { useMoneyMask } from "../../../../hooks/useMoneyMask";
import { SHistorys } from "./History.style";
import dollars from "/picture/svg/dollars.svg";
interface IHistorys {
  data?: any[];
}
export const Historys = ({ data }: IHistorys) => {
  const { formatWithSpaces } = useMoneyMask();
  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "long" });
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${day} ${month} at ${hours}:${minutes}`;
  }
  return (
    <SHistorys>
      {data?.map((elem) => (
        <div className="historyElem">
          <div className="left">
            <h4>{`${
              elem.type === "phone" ? "Phone number ☎️" : "Card 💳"
            }`}</h4>
            <span>{formatDate(elem.transaction_date)}</span>
          </div>
          <div className="right">
            <div>
              <img src={dollars} alt="dollars" />
              <h4> {formatWithSpaces(elem.transaction)} UZS</h4>
            </div>
            <p
              className={`status ${
                elem.status === "denied"
                  ? "denied"
                  : elem.status === "success"
                  ? "success"
                  : "process"
              }`}
            >{`${
              elem.status === "denied"
                ? "denied"
                : elem.status === "success"
                ? "success"
                : "in process"
            }`}</p>
          </div>
        </div>
      ))}
    </SHistorys>
  );
};
