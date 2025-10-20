import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateGameConfigDto } from './dto/create-game-config.dto';
import { UpdateGameConfigDto } from './dto/update-game-config.dto';
import { GameConfigModel } from './models/game-config.model';

@Injectable()
export class GameConfigService {
  constructor(
    @InjectModel(GameConfigModel)
    private readonly model: typeof GameConfigModel,
  ) {}

  create(dto: CreateGameConfigDto) {
    return this.model.create(dto);
  }

  findAll() {
    return this.model.findAll();
  }

  findOne(id: string) {
    return this.model.findByPk(id);
  }

  findByName(name: string) {
    return this.model.findOne({ where: { name } });
  }

  async update(id: string, dto: UpdateGameConfigDto) {
    const config = await this.model.findByPk(id);
    if (!config) return null;
    return config.update(dto);
  }

  async remove(id: string) {
    const config = await this.model.findByPk(id);
    if (!config) return null;
    await config.destroy();
    return { deleted: true };
  }
}
