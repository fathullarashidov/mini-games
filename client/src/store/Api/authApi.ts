import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";
import type {
  IRegistrationResponse,
  IRegistrationPayload,
  IGetAllWinnerUsersResponse,
  IGetUsersByIdResponse,
} from "./types";
export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    registerUser: builder.mutation<IRegistrationResponse, IRegistrationPayload>(
      {
        query: (payload) => ({
          url: "/users",
          method: "POST",
          body: payload,
        }),
      }
    ),
    getUserById: builder.query<IGetUsersByIdResponse, any>({
      query: (chat_id: number) => ({
        url: `/users`,
        params: { chat_id },
      }),
    }),
    getAllWinnerUsers: builder.query<IGetAllWinnerUsersResponse, any>({
      query: () => `/leaderboard/winners`,
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useGetUserByIdQuery,
  useLazyGetUserByIdQuery,
  useGetAllWinnerUsersQuery,
} = authApi;
