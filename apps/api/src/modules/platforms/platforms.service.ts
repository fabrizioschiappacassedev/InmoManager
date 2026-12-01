import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Platform } from '../../entities/platform.entity.js';

@Injectable()
export class PlatformsService {
  constructor(
    @InjectRepository(Platform)
    private platformRepository: Repository<Platform>,
  ) {}

  async findAll(): Promise<Platform[]> {
    return this.platformRepository.find({
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Platform | null> {
    return this.platformRepository.findOne({
      where: { id },
    });
  }

  async findByCode(code: string): Promise<Platform | null> {
    return this.platformRepository.findOne({
      where: { code },
    });
  }
}
