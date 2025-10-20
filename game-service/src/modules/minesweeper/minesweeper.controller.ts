import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { MinesweeperService } from './minesweeper.service';
import { CreateMinesweeperGameDto } from './dto/create-game.dto';
import { RevealCellDto } from './dto/reveal-cell.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Minesweeper')
@Controller('minesweeper')
export class MinesweeperController {
  constructor(private readonly service: MinesweeperService) {}

  @Post('create')
  @ApiOperation({ summary: 'Создать новую игру' })
  @ApiBody({ type: CreateMinesweeperGameDto })
  @ApiResponse({ status: 201, description: 'Игра успешно создана' })
  async createGame(@Body() dto: CreateMinesweeperGameDto) {
    return this.service.createGame(dto);
  }

  @Post('reveal')
  @ApiOperation({ summary: 'Открыть ячейку на поле' })
  @ApiBody({ type: RevealCellDto })
  @ApiResponse({ status: 200, description: 'Обновлённое поле игры' })
  async revealCell(@Body() dto: RevealCellDto) {
    return this.service.revealCell(dto);
  }

  @Get('game/:id')
  @ApiOperation({ summary: 'Получить игру по ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID игры' })
  @ApiResponse({ status: 200, description: 'Данные об игре' })
  async getGame(@Param('id') id: string) {
    return this.service.getGameById(id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Получить историю игр' })
  @ApiQuery({ name: 'user_id', type: 'string', description: 'ID пользователя' })
  @ApiResponse({ status: 200, description: 'Данные об играх' })
  getHistory(@Query('user_id') userId: string) {
    return this.service.getHistory(userId);
  }
}
