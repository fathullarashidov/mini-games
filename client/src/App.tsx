import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Suspense } from "react";
import {
  MainPage,
  WithdrawPage,
  HistoryPage,
  TetrisPageStart,
  AplicationSubmited,
  GameScreen,
  StubPage,
} from "./roots";
import TetrisPageEnd from "./pages/TetrisPage/TetrisPageEnd";
import { Loader } from "./components/Loader/Loader";
// import { Miner } from "./pages/MinerGame/Miner";
// import { Classic2048 } from "./pages/Classic2048/Classic2048";
import CarGame from "./pages/CarGame/CarGame";
import { useTranslation } from "react-i18next";
import { Classic2048 } from "./pages/Classic2048/Classic2048";
import { Miner } from "./pages/MinerGame/Miner";
function App() {
  const { t } = useTranslation();
  return (
    <div className="App">
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route element={<MainPage />} path="/" />

            <Route element={<TetrisPageStart />} path="/tetris-page" />
            <Route
              element={<GameScreen key={Date.now()} />}
              path="/game-screen"
            />
            <Route element={<CarGame />} path="/car-game-page" />
            <Route element={<WithdrawPage />} path="/withdraw-page" />
            <Route
              element={
                // <StubPage
                //   title={"Игра обновляется"}
                //   subtitle={"Новые уровни, улучшенная графика и больше фана."}
                // />
                <Miner />
              }
              path="/miner-game"
            />
            <Route element={<Classic2048 />} path="/game-2048" />
            <Route
              element={<AplicationSubmited />}
              path="/aplication-submited-page"
            />
            <Route element={<HistoryPage />} path="/history-page" />
            <Route element={<TetrisPageEnd />} path="/game-over" />
            <Route
              element={
                <StubPage
                  title={t("Something awesome")}
                  subtitle={t("This page is still")}
                />
              }
              path="/game-page"
            />
            <Route
              element={
                <StubPage
                  title={t("Something awesome")}
                  subtitle={t("This page is still")}
                />
              }
              path="/tournament-page"
            />
            <Route
              element={
                <StubPage
                  title={t("Something awesome")}
                  subtitle={t("This page is still")}
                />
              }
              path="/profile-page"
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
}

export default App;
