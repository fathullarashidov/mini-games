import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { I2048Response } from "../Api/game2048";
import { GameStatus } from "./MinerGameSlice";
interface State extends I2048Response {
  gameStep?: GameStatus;
}
const initialState: State = {
  game_id: "",
  user_id: "",
  board: [[0]],
  visible_board: [[""]],
  points: 0,
  is_finished: false,
  updatedAt: "",
  createdAt: "",
  gameStep: GameStatus.IDLE,
};

const game2048Slice = createSlice({
  name: "game2048Slice",
  initialState,
  reducers: {
    setGame2048: (_, action: PayloadAction<State>) => {
      return action.payload;
    },
    setGame2048Status: (state, action: PayloadAction<GameStatus>) => {
      state.gameStep = action.payload;
    },
  },
});

export const { setGame2048, setGame2048Status } = game2048Slice.actions;

export default game2048Slice.reducer;

export const select2048GameId = (state: RootState) =>
  state.game2048Slice.game_id;
export const select2048GameScore = (state: RootState) =>
  state.game2048Slice.points;

export const select2048GameStatus = (state: RootState) =>
  state.game2048Slice.gameStep;
