import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { IStepMinerGameResponse } from "../Api/minerGame";
export enum GameStatus {
  IDLE = "idle", // начальное состояние
  WAITING = "waiting", // ожидание старта
  STARTED = "started", // игра идет
  PAUSED = "paused", // игра на паузе
  EXPIRED = "expired", // время истекло
  FINISHED = "finished", // игра завершена
  FAILED = "failed", // проигрыш
  SUCCESS = "success", // победа
}
interface MinerGameState {
  mines: number;
  gameStep: GameStatus;
  gameId: string;
  game: IStepMinerGameResponse | null;
}
const initialState: MinerGameState = {
  mines: 5,
  gameStep: GameStatus.IDLE,
  gameId: "",
  game: null,
};
const minerGameSlice = createSlice({
  name: "minerGameSlice",
  initialState,
  reducers: {
    setGamePoint: (state, action: PayloadAction<number>) => {
      state.mines = action.payload;
    },
    setMinerGameStatus: (state, action: PayloadAction<GameStatus>) => {
      state.gameStep = action.payload;
    },
    setMinerGameId: (state, action: PayloadAction<string>) => {
      state.gameId = action.payload;
    },
    setMinerGame: (state, action: PayloadAction<IStepMinerGameResponse>) => {
      state.game = action.payload;
    },
  },
});
export const {
  setGamePoint,
  setMinerGameStatus,
  setMinerGameId,
  setMinerGame,
} = minerGameSlice.actions;

export default minerGameSlice.reducer;
export const selectMinerPoint = (state: RootState) =>
  state.minerGameSlice.mines;
export const selectMinerGameStatus = (state: RootState) =>
  state.minerGameSlice.gameStep;
export const selectMinerGameId = (state: RootState) =>
  state.minerGameSlice.gameId;
export const selectMinerGame = (state: RootState) => state.minerGameSlice.game;
