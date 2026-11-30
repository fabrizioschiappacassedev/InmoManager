import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PropertyMedia } from './entities/property-media.entity.js';
import { CreatePropertyMediaDto } from './dto/create-property-media.dto.js';
import { UpdatePropertyMediaDto } from './dto/update-property-media.dto.js';

@Injectable()
export class PropertyMediaService {
  constructor(
    @InjectRepository(PropertyMedia)
    private mediaRepository: Repository<PropertyMedia>,
  ) {}

  async create(createDto: CreatePropertyMediaDto): Promise<PropertyMedia> {
    const media = this.mediaRepository.create(createDto);
    return this.mediaRepository.save(media);
  }

  async findAll(propertyId: string): Promise<PropertyMedia[]> {
    return this.mediaRepository.find({
      where: { propertyId },
      order: { sortOrder: 'ASC' },
    });
  }

  async findOne(id: string): Promise<PropertyMedia | null> {
    return this.mediaRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: string,
    updateDto: UpdatePropertyMediaDto,
  ): Promise<PropertyMedia | null> {
    const media = await this.findOne(id);
    if (!media) {
      return null;
    }
    const updated = Object.assign({}, media, updateDto);
    return this.mediaRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.mediaRepository.softDelete(id);
  }
}
