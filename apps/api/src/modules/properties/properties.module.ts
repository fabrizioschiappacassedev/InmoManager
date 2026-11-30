import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertiesService } from './properties.service.js';
import { PropertiesController } from './properties.controller.js';
import { PropertyMediaService } from './property-media.service.js';
import { PropertyMediaController } from './property-media.controller.js';
import { Property } from '../../entities/property.entity.js';
import { PropertyMedia } from './entities/property-media.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Property, PropertyMedia])],
  controllers: [PropertiesController, PropertyMediaController],
  providers: [PropertiesService, PropertyMediaService],
  exports: [PropertiesService, PropertyMediaService],
})
export class PropertiesModule {}
