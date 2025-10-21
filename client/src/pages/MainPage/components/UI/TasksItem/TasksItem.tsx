import { ReactNode } from "react";
import { STasksItem } from "./TasksItem.style";
import { useCompleteTaskMutation } from "../../../../../store/Api/tasksApi";
import { useSelector } from "react-redux";
import { selectUserId } from "../../../../../store/UserStore/userSelector";
import Storm from "/src/assets/storm.json";
import Lottie from "lottie-react";
interface ITasksItemProps {
  title: string;
  buttonText?: string;
  img: string;
  isDisabled?: boolean;
  children?: ReactNode;
  path?: string;
  taskPont: string;
  task_id: string;
}

export const TasksItem = ({
  task_id,
  title,
  buttonText,
  img,
  isDisabled = false,
  children,
  taskPont,
}: ITasksItemProps) => {
  const [completeTask] = useCompleteTaskMutation();
  const user_id = useSelector(selectUserId);
  const handleClick = () => {
    completeTask({
      task_id,
      user_id,
    });
  };
  return (
    <STasksItem>
      {isDisabled && <div className="disable"></div>}
      <div className="left">
        <img className="info" src={img} alt="" />
        <div className="desc">
          <h4>{title}</h4>
          <p>
            <span>+</span>
            <div className="img">
              <Lottie
                className="taskCoin"
                autoplay={false}
                loop={false}
                animationData={Storm}
                initialSegment={[0, 1]}
              />
            </div>
            <span>{taskPont}</span>
          </p>
        </div>
      </div>
      {children ? (
        children
      ) : (
        <button onClick={handleClick}>{buttonText}</button>
      )}
    </STasksItem>
  );
};
