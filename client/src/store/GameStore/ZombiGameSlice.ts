import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IZombieItem } from "../Api/types";

interface Zombie extends IZombieItem {
  lane: number;
  position: number;
  clicks: number;
  required_clicks: number;
}

interface GameState {
  zombies: Zombie[];
  score: number;
  timeLeft: number;
  isGameRunning: boolean;
  gameVersion: number;
  gameId: string | null;
  allZombies: Zombie[];
  lastSpawnTime: number;
  finalScore: number | null;
}

const initialState: GameState = {
  zombies: [],
  score: 0,
  timeLeft: 60,
  isGameRunning: true,
  gameVersion: 0,
  gameId: null,
  allZombies: [],
  lastSpawnTime: 0,
  finalScore: null,
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    setGameId: (state, action: PayloadAction<string>) => {
      state.gameId = action.payload;
    },

    setZombies: (state, action: PayloadAction<IZombieItem[]>) => {
      // Создаем 6 очередей для каждой линии
      const lanes: Zombie[][] = [[], [], [], [], [], []];

      // Распределяем зомби по линиям равномерно
      action.payload.forEach((zombie, index) => {
        const lane = index % 6;
        lanes[lane].push({
          ...zombie,
          lane,
          position: 0,
          clicks: 0,
          required_clicks: zombie.name === "Зомби-гигант" ? 15 : 1,
        });
      });

      // Сохраняем все зомби с правильным распределением
      state.allZombies = lanes.flat();

      // Спавним первых по 1 зомби на каждую линию
      state.allZombies = lanes.flat();
      state.zombies = lanes.map((lane) => ({ ...lane[0] }));
      lanes.forEach((lane) => {
        if (lane.length > 0) {
          state.allZombies = state.allZombies.filter(
            (z) => z.id !== lane[0].id
          );
        }
      });
    },
    updateZombie: (state, action: PayloadAction<Zombie>) => {
      const index = state.zombies.findIndex(z => z.id === action.payload.id);
      if (index !== -1) {
        state.zombies[index] = action.payload;
      }
    },
    removeZombie: (state, action: PayloadAction<number>) => {
      state.zombies = state.zombies.filter((z) => z.id !== action.payload);
    },

    spawnNextZombies: (state) => {
      if (!state.isGameRunning) return; 
      const now = Date.now();
      if (now - state.lastSpawnTime < 1000) return;
      state.lastSpawnTime = now;

      // Считаем текущие зомби на каждой линии
      const laneCount: Record<number, number> = {};
      state.zombies.forEach((zombie) => {
        laneCount[zombie.lane] = (laneCount[zombie.lane] || 0) + 1;
      });

      // Группируем allZombies по линиям
      const laneMap = new Map<number, Zombie[]>();
      for (let i = 0; i < 6; i++) {
        laneMap.set(i, []);
      }
      state.allZombies.forEach((zombie) => {
        laneMap.get(zombie.lane)?.push(zombie);
      });

      // Фильтруем доступные линии
      const availableLanes = Array.from(laneMap.entries())
        .filter(
          ([lane, zombies]) => zombies.length > 0 && (laneCount[lane] || 0) < 5
        )
        .map(([lane]) => lane);

      // Выбираем случайное количество зомби (3-5), не больше, чем доступных линий
      const spawnCount = Math.min(
        Math.floor(Math.random() * 3) + 3, // 3, 4 или 5
        availableLanes.length
      );

      // Перемешиваем доступные линии и берем первые N
      const shuffledLanes = availableLanes.sort(() => Math.random() - 0.5);
      const lanesToSpawn = shuffledLanes.slice(0, spawnCount);

      let spawned = 0;

      for (const lane of lanesToSpawn) {
        const laneZombies = laneMap.get(lane);
        if (laneZombies && laneZombies.length > 0) {
          const zombie = laneZombies.pop()!;
          state.zombies.push({ ...zombie });
          state.allZombies = state.allZombies.filter((z) => z.id !== zombie.id);
          spawned++;
        }
      }
    },
    moveZombies: (state) => {
      state.zombies.forEach((zombie) => {
        zombie.position += 0.5; // Уменьшенная скорость движения
      });

      // Удаляем зомби, дошедших до конца
      state.zombies = state.zombies.filter((zombie) => zombie.position < 100);
    },

    updateScore: (state, action: PayloadAction<number>) => {
      state.score += action.payload;
    },

    decrementTime: (state) => {
      if (state.isGameRunning && state.timeLeft > 0) {
        state.timeLeft -= 1;
      }
    },

    endGame: (state) => {
      state.isGameRunning = false;
    },
    setFinalScore: (state, action: PayloadAction<number>) => {
      state.finalScore = action.payload;
    },
    resetGame: (state) => {
      return {
        ...initialState,
        gameVersion: state.gameVersion + 1,
        allZombies: [], // Явно очищаем allZombies
        zombies: [], // Явно очищаем zombies
      };
    },
  },
});

export const {
  setGameId,
  setZombies,
  moveZombies,
  updateScore,
  decrementTime,
  endGame,
  resetGame,
  spawnNextZombies,
  removeZombie,
  setFinalScore,
  updateZombie,
} = gameSlice.actions;

export default gameSlice.reducer;
