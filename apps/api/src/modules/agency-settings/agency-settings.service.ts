import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AgencySettings } from '../../entities/agency-settings.entity.js';
import { UpdateAgencySettingsDto } from './dto/update-agency-settings.dto.js';

@Injectable()
export class AgencySettingsService {
  constructor(
    @InjectRepository(AgencySettings)
    private settingsRepository: Repository<AgencySettings>,
  ) {}

  async get(): Promise<AgencySettings | null> {
    return this.settingsRepository.findOne({
      where: { singleton: true },
    });
  }

  async update(
    updateDto: UpdateAgencySettingsDto,
  ): Promise<AgencySettings | null> {
    const settings = await this.get();
    if (!settings) {
      return null;
    }
    const updated = Object.assign({}, settings, updateDto);
    return this.settingsRepository.save(updated);
  }
}
