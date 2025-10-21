import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";
import {
  ICreateZombiGameResponse,
  IEndZombieGamePayload,
  IKillZombiePayload,
  IKillZombiesErrorResponse,
  IKillZombiesResponse,
} from "./types";

export const zombieGameApi = createApi({
  reducerPath: "zombieGameApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    createZombiGame: builder.mutation<ICreateZombiGameResponse, number>({
      query: (payload) => ({
        url: "/games/zombie-rush/start",
        method: "POST",
        body: {
          user_id: payload
        },
      }),
    }),
    killZombi: builder.mutation<
      IKillZombiesResponse | IKillZombiesErrorResponse,
      IKillZombiePayload
    >({
      query: (payload) => ({
        url: "/games/zombie-rush/kill",
        method: "POST",
        body: payload,
      }),
    }),
    endZombiGame: builder.mutation<any, IEndZombieGamePayload>({
      query: (payload) => ({
        url: "/games/zombie-rush/end",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useCreateZombiGameMutation,
  useKillZombiMutation,
  useEndZombiGameMutation,
} = zombieGameApi;
