import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IGetUsersByIdResponse } from "../Api/types";

// Определяем тип состояния
interface IUserState {
  user_id: number;
  chat_id: string;
  language: string;
  username: string;
  phone: string;
  promo_accepted: boolean;
  ref: string;
  balance: number;
  wallet: number;
  createdAt: string;
  updatedAt: string;
  boosts: number;
}

const initialState: IUserState = {
  user_id: 0,
  chat_id: "",
  language: "ru",
  username: "",
  phone: "",
  promo_accepted: true,
  ref: "",
  balance: 0,
  wallet: 0,
  createdAt: "",
  updatedAt: "",
  boosts: 0,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Запись данных пользователя
    setUserData: (state, action: PayloadAction<IGetUsersByIdResponse>) => {
      state.user_id = action.payload.id || 0;
      state.chat_id = action.payload.chat_id || "";
      state.language = action.payload.language || "ru";
      state.username = action.payload.username || "";
      state.phone = action.payload.phone || "";
      state.promo_accepted = action.payload.promo_accepted || false;
      state.ref = action.payload.ref || "";
      state.balance = action.payload.balance || 0;
      state.wallet = action.payload.wallet || 0;
      state.createdAt = action.payload.createdAt || "";
      state.updatedAt = action.payload.updatedAt || "";
      state.boosts = action.payload.boosts || 0;
    },

    // Обновление баланса
    updateBalance: (state, action: PayloadAction<number>) => {
      state.balance = action.payload;
    },

    // Обновление кошелька
    updateWallet: (state, action: PayloadAction<number>) => {
      state.wallet = action.payload;
    },

    // Сброс состояния к начальному
    clearUserData: () => initialState,

    // Обновление языка
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
  },
});

// Экспортируем actions
export const {
  setUserData,
  updateBalance,
  updateWallet,
  clearUserData,
  setLanguage,
} = userSlice.actions;

// Экспортируем reducer
export default userSlice.reducer;
