import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { Game2048Service } from './game-2048.service';
import { CreateGameDto } from './dto/create-game-2048.dto';
import { MoveDto } from './dto/move.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FinishGameDto } from './dto/finish-game.dto';

@ApiTags('2048 Game')
@Controller('2048')
export class Game2048Controller {
  constructor(private readonly gameService: Game2048Service) {}

  @Post('start')
  @ApiOperation({ summary: 'Создать новую игру' })
  @ApiResponse({ status: 201, description: 'Игра создана' })
  create(@Body() dto: CreateGameDto) {
    return this.gameService.createGame(dto);
  }

  @Post('move')
  @ApiOperation({ summary: 'Сделать ход' })
  @ApiResponse({ status: 200, description: 'Ход выполнен' })
  move(@Body() dto: MoveDto) {
    return this.gameService.makeMove(dto);
  }

  @Get('history')
  @ApiOperation({ summary: 'Получить историю игр пользователя' })
  @ApiResponse({ status: 200, description: 'История получена' })
  getHistory(@Query('user_id') user_id: string) {
    return this.gameService.getHistory(user_id);
  }

  @Post('finish')
  finishGame(@Body() dto: FinishGameDto) {
    return this.gameService.finishGame(dto.game_id);
  }
}
