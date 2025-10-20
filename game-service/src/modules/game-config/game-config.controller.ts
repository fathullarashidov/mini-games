import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { GameConfigService } from './game-config.service';
import { CreateGameConfigDto } from './dto/create-game-config.dto';
import { UpdateGameConfigDto } from './dto/update-game-config.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Game Config')
@Controller('game-config')
export class GameConfigController {
  constructor(private readonly service: GameConfigService) {}

  @Post()
  @ApiOperation({ summary: 'Создать конфигурацию' })
  @ApiResponse({ status: 201, description: 'Конфигурация создана' })
  create(@Body() dto: CreateGameConfigDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить все конфигурации' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить одну конфигурацию по ID' })
  @ApiParam({ name: 'id', type: 'string' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить конфигурацию по ID' })
  @ApiParam({ name: 'id', type: 'string' })
  update(@Param('id') id: string, @Body() dto: UpdateGameConfigDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить конфигурацию по ID' })
  @ApiParam({ name: 'id', type: 'string' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
