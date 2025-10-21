import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";

interface ICreateMinerGamePayload {
  user_id: number;
  mines: number;
}
interface ICreateMinerGameResponse {
  game_id: string;
  is_finished: boolean;
  is_win: boolean;
  is_lose: boolean;
  user_id: string;
  width: number;
  height: number;
  mines: number;
  field: (string | number)[][];
  revealed: boolean[][];
  createdAt: string;
  updatedAt: string;
  points: number;
}
interface IStepMinerGamePayload {
  game_id: string;
  row: number;
  column: number;
}
export interface IStepMinerGameResponse extends ICreateMinerGameResponse {}
export const minerGame = createApi({
  reducerPath: "minerGame",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    createMinerGame: builder.mutation<
      ICreateMinerGameResponse,
      ICreateMinerGamePayload
    >({
      query: (payload) => ({
        method: "POST",
        url: "/games/minesweeper/start",
        body: payload,
      }),
    }),
    stepMinerGame: builder.mutation<
      IStepMinerGameResponse,
      IStepMinerGamePayload
    >({
      query: (payload) => ({
        method: "POST",
        url: "/games/minesweeper/reveal",
        body: payload,
      }),
    }),
    finishMinerGame: builder.mutation<any, { game_id: string }>({
      query: (payload) => ({
        method: "POST",
        url: "/games/minesweeper/finish",
        body: payload,
      }),
    }),
  }),
});

export const {
  useCreateMinerGameMutation,
  useStepMinerGameMutation,
  useFinishMinerGameMutation,
} = minerGame;
