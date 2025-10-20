import { Module } from '@nestjs/common';
import { Game2048Module } from './modules/game-2048/game-2048.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { GameConfigModule } from './modules/game-config/game-config.module';
import { MinesweeperModule } from './modules/minesweeper/minesweeper.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRootAsync({
      useFactory: () => ({
        dialect: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASS || 'postgres',
        database: process.env.DB_NAME || 'game_2048',
        models: [],
        autoLoadModels: true,
        synchronize: true,
        // sync: { force: true },
        logging: false,
      }),
    }),
    Game2048Module,
    MinesweeperModule,
    ConfigModule,
    GameConfigModule,
    // RoadRacerModule,
  ],
})
export class AppModule {}
