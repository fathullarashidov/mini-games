import express from 'express';
import { userRouter } from '@/api/routes/user.routes';
import { configRouter } from '@/api/routes/config.routes';
import { balanceRouter } from '@/api/routes/balance.routes';
import walletLogRoutes from '@/api/routes/wallet.routes';
import boostRoutes from '@/api/routes/boost.routes';

import cors from 'cors';
import { gamesRouter } from '@/api/routes/games/games.routes';
import { zombieRushRouter } from '@/api/routes/games/zombieRush.routes';
import { leaderboardRouter } from '@/api/routes/leaderboard.routes';
import { errorHandler } from '@/middleware/errorHandler';
import { taskRouter } from '@/api/routes/task.routes';
import { referralRouter } from '@/api/routes/referral.routes';
import { game2048Routes } from '@/api/routes/games/game-2048.routes';
import { minesweeperRoutes } from '@/api/routes/games/minesweeper.routes';
import { adminRouter } from '@/api/routes/admins.routes';

const app = express();

// Middleware
app.use(
	cors({
		origin: '*'
	})
);
app.use(express.json());

// Routes
app.use('/users', userRouter);
app.use('/config', configRouter);
app.use('/balance', balanceRouter);
app.use('/wallet', walletLogRoutes);
app.use('/boost', boostRoutes);
app.use('/tasks', taskRouter);
app.use('/referral', referralRouter);
app.use('/admin', adminRouter);

app.use('/leaderboard', leaderboardRouter);

// games
app.use('/games', gamesRouter);
app.use('/games/zombie-rush', zombieRushRouter);
app.use('/games/2048', game2048Routes);
app.use('/games/minesweeper', minesweeperRoutes);

app.use(errorHandler);

export default app;
