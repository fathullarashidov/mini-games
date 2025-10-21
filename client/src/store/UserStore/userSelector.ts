import { RootState } from "../store";

export const selectUser = (state: RootState) => state.user;
export const selectUserId = (state: RootState) => state.user.user_id;
export const selectChatId = (state: RootState) => state.user.chat_id;
export const selectLanguage = (state: RootState) => state.user.language;
export const selectBalance = (state: RootState) => state.user.balance;
export const selectWallet = (state: RootState) => state.user.wallet;

export const selectZombiGameId = (state: RootState) => state.game.gameId;
