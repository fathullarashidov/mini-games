import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";
import { ICreateWithdrawPayload, ICreateWithdrawResponse } from "./types";

interface IGetUserWalletByIdResponse {
  id: number;
  user_id: number;
  transaction_date: string;
  transaction: string;
  transaction_comment: string;
  wallet: string;
  status: string;
  type: string;
  createdAt: string;
  updatedAt: string;
}

export const walletApi = createApi({
  reducerPath: "walletApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getUserWalletById: builder.query<IGetUserWalletByIdResponse[], any>({
      query: (user_id: number) => ({
        url: `/wallet/history`,
        params: { user_id },
      }),
    }),
    createWithdraw: builder.mutation<
      ICreateWithdrawResponse,
      ICreateWithdrawPayload
    >({
      query: (payload) => ({
        url: `/wallet/withdraw`,
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useGetUserWalletByIdQuery, useCreateWithdrawMutation } =
  walletApi;
