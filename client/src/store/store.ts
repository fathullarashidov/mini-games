import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./Api/authApi";
import { balanceApi } from "./Api/balanceApi";
import zombiGameReducer from "./GameStore/ZombiGameSlice";
import userData from "./UserStore/UserStore";
import minerGameReducer from "./GameStore/MinerGameSlice";
import game2048Reducers from "./GameStore/game2048Slice";
import { walletApi } from "./Api/wallet";
import { zombieGameApi } from "./Api/zombieGameApi";
import { minerGame } from "./Api/minerGame";
import { game2048 } from "./Api/game2048";
import { tasksApi } from "./Api/tasksApi";
export const store = configureStore({
  reducer: {
    game: zombiGameReducer,
    user: userData,
    minerGameSlice: minerGameReducer,
    game2048Slice: game2048Reducers,
    [authApi.reducerPath]: authApi.reducer,
    [balanceApi.reducerPath]: balanceApi.reducer,
    [walletApi.reducerPath]: walletApi.reducer,
    [zombieGameApi.reducerPath]: zombieGameApi.reducer,
    [minerGame.reducerPath]: minerGame.reducer,
    [game2048.reducerPath]: game2048.reducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      authApi.middleware,
      balanceApi.middleware,
      walletApi.middleware,
      zombieGameApi.middleware,
      minerGame.middleware,
      game2048.middleware,
      tasksApi.middleware,
    ]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
