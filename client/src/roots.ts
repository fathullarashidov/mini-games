import { lazy } from "react";

const MainPage = lazy(() => import("./pages/MainPage/MainPage"));
const WithdrawPage = lazy(() => import("./pages/WithdrawPage/WithdrawPage"));
const HistoryPage = lazy(() => import("./pages/HistoryPage/HistoryPage"));
const TetrisPageStart = lazy(
  () => import("./pages/TetrisPage/TetrisPageStart")
);
const AplicationSubmited = lazy(
  () => import("./pages/WithdrawPage/ui/AplicationSubmited")
);
const GameScreen = lazy(
  () => import("./pages/TetrisPage/components/GameScreen")
);
const StubPage = lazy(() => import("./pages/StubPage/StubPage"));
export {
  MainPage,
  WithdrawPage,
  HistoryPage,
  TetrisPageStart,
  AplicationSubmited,
  GameScreen,
  StubPage,
};
