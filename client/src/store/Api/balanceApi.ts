import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseUrl } from "../../utils/baseUrl";

export const balanceApi = createApi({
  reducerPath: "balanceApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    createBalance: builder.mutation<any, any>({
      query: (payload) => ({
        url: "/balance/operation",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useCreateBalanceMutation } = balanceApi;
