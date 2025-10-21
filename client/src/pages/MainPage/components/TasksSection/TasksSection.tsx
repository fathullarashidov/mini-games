import { useTranslation } from "react-i18next";
import { Header } from "../UI/Header/Header";
import { TasksItem } from "../UI/TasksItem/TasksItem";
import { STasksSection } from "./TasksSection.style";
import { ReferralShare } from "../../../../components/UI/RefralShare/ReferalShare";
import { useSelector } from "react-redux";
import { selectUserId } from "../../../../store/UserStore/userSelector";
import {
  useGetAllTasksQuery,
  useLazyGetTasksByUserIdQuery,
} from "../../../../store/Api/tasksApi";
import { useEffect } from "react";
import { useMoneyMask } from "../../../../hooks/useMoneyMask";
import { Link } from "react-router-dom";

interface ITasksSectionProps {
  Id?: number;
}

export const TasksSection = ({ Id }: ITasksSectionProps) => {
  const { t } = useTranslation();
  const userId = useSelector(selectUserId);
  const [fetchTrigger, { data: dataId }] = useLazyGetTasksByUserIdQuery();
  const { data } = useGetAllTasksQuery(null);
  useEffect(() => console.log(dataId), [dataId]);
  useEffect(() => console.log(Id), []);
  const { formatWithSpaces } = useMoneyMask();
  useEffect(() => {
    if (Id) {
      fetchTrigger(Id);
    }
  }, [Id]);

  return (
    <STasksSection>
      <Header title={t("Tasks")} />
      <p>{t("Complete tasks")}</p>
      <div className="taskWrapper">
        <TasksItem
          taskPont={formatWithSpaces("500000")}
          img="/picture/svg/taskImg1.svg"
          task_id="#"
          children={
            <ReferralShare
              referralLink={`https://t.me/StormiGame_bot?start=u${userId}`}
            />
          }
          title={t("Invite a friend")}
        />
        {data?.length &&
          data.map((elem, index) => (
            <TasksItem
              key={index}
              img="/picture/svg/taskImg2.svg"
              buttonText="Open"
              title={t("Subscribe to the channel")}
              path={elem.link}
              taskPont={formatWithSpaces(elem.reward)}
              task_id={elem.task_id}
              children={<Link to={elem.link}>open</Link>}
            />
          ))}
      </div>
    </STasksSection>
  );
};
