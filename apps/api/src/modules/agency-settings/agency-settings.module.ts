import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgencySettingsService } from './agency-settings.service.js';
import { AgencySettingsController } from './agency-settings.controller.js';
import { AgencySettings } from '../../entities/agency-settings.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([AgencySettings])],
  controllers: [AgencySettingsController],
  providers: [AgencySettingsService],
  exports: [AgencySettingsService],
})
export class AgencySettingsModule {}
