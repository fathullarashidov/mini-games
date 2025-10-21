export interface IRegistrationPayload {
  chat_id: number;
  language: string;
  login: string;
  phone: string;
  promo_accepted: boolean;
  ref: string;
  balance: number | null;
  wallet: number;
}
export interface IRegistrationResponse extends IRegistrationPayload {
  user_id: number;
  updatedAt: string;
  createdAt: string;
}
export interface IGetUsersByIdResponse {
  boosts: number;
  id: number;
  chat_id: string;
  language: string;
  username: string;
  phone: string;
  promo_accepted: true;
  ref: string;
  balance: number;
  wallet: number;
  createdAt: string;
  updatedAt: string;
}
export interface IGetWinnerUserResponse {
  id: number;
  username: string;
  balance: string;
  position: number;
}
export type IGetAllWinnerUsersResponse = IGetWinnerUserResponse[];

// ZombiGame Type START
export interface IZombieItem {
  id: number;
  name: "normal" | "disco" | "girl" | "giant" | string;
  description: string;
  points: number;
  required_clicks: number;
}
export interface ICreateZombiGameResponse {
  game: {
    game_id: string;
    id: number;
    user_id: number;
    start: string;
    end: string;
    killed_zombies: [];
    points: number;
    updatedAt: string;
    createdAt: string;
  };
  game_id: string;
  zombies: IZombieItem[];
}

export interface IKillZombiePayload {
  user_id: number;
  game_id: string;
  zombie_id: number;
}
export interface IKillZombieResponse {
  id: number;
  game_id: string;
  user_id: number;
  start: string;
  end: string;
  killed_zombies: number[];
  points: number;
  createdAt: string;
  updatedAt: string;
}
export type IKillZombiesResponse = [number, []];
export interface IKillZombiesErrorResponse {
  type: string;
  status: number;
  message: string;
  data: IKillZombiesResponse[];
}
export interface IEndZombieGamePayload {
  user_id: number;
  game_id: string;
}

export interface ICreateWithdrawPayload {
  user_id: number;
  type: "phone" | "card";
  amount: number;
}
export interface ICreateWithdrawResponse {
  id: number;
  user_id: number;
  transaction: string;
  transaction_comment: string;
  transaction_date: string;
  wallet: string;
  type: "phone" | "card";
  status: string;
  updatedAt: string;
  createdAt: string;
}
// ZombiGame Type END
