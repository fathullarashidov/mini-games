import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";
export interface I2048Response {
  game_id: string;
  user_id: string;
  board: number[][];
  visible_board: (string | number)[][];
  points: number;
  is_finished: boolean;
  updatedAt: string;
  createdAt: string;
}
interface IGameStep2048Payload {
  game_id: string;
  direction: "left" | "right" | "up" | "down" | string;
}
export const game2048 = createApi({
  reducerPath: "game2048",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    create2048: builder.mutation<I2048Response, { user_id: number }>({
      query: (payload) => ({
        method: "POST",
        url: "/games/2048/start",
        body: payload,
      }),
    }),
    gameStep2048: builder.mutation<I2048Response, IGameStep2048Payload>({
      query: (payload) => ({
        method: "POST",
        url: "/games/2048/move",
        body: payload,
      }),
    }),
    gameFinish2048: builder.mutation<I2048Response, { game_id: string }>({
      query: (payload) => ({
        method: "POST",
        url: "/games/2048/finish",
        body: payload,
      }),
    }),
  }),
});

export const {
  useCreate2048Mutation,
  useGameStep2048Mutation,
  useGameFinish2048Mutation,
} = game2048;
