import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";
interface ITask {
  task_id: string;
  name: string;
  description: string;
  reward: string;
  link: string;
  createdAt: string;
  updatedAt: string;
}
type IGetAllTasksResponse = ITask[];
export const tasksApi = createApi({
  reducerPath: "tasksApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getAllTasks: builder.query<IGetAllTasksResponse, null>({
      query: () => "/tasks",
    }),
    getTasksByUserId: builder.query<any, number>({
      query: (userId) => ({
        url: `/tasks/user`,
        params: {
          user_id: userId,
        },
      }),
    }),
    completeTask: builder.mutation<any, any>({
      query: (payload) => ({
        url: "/tasks/user",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useCompleteTaskMutation,
  useGetAllTasksQuery,
  useLazyGetTasksByUserIdQuery,
  useGetTasksByUserIdQuery,
} = tasksApi;
