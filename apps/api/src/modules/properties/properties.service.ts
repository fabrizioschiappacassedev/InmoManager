import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from '../../entities/property.entity.js';
import { CreatePropertyDto } from './dto/create-property.dto.js';
import { UpdatePropertyDto } from './dto/update-property.dto.js';
import { ListPropertiesDto } from './dto/list-properties.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,
  ) {}

  async create(createPropertyDto: CreatePropertyDto): Promise<Property> {
    const property = this.propertyRepository.create(createPropertyDto);
    return this.propertyRepository.save(property);
  }

  async findAll(query: ListPropertiesDto) {
    const { page, limit, type, branchId, city, neighborhood } = query;

    const where: any = {};
    if (type) where.type = type;
    if (branchId) where.branchId = branchId;
    if (city) where.address = { ...where.address, city };
    if (neighborhood) where.address = { ...where.address, neighborhood };

    const [items, total] = await Promise.all([
      this.propertyRepository.find({
        where,
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.propertyRepository.count({ where }),
    ]);

    return paginate(items, total, query);
  }

  async findOne(id: string): Promise<Property | null> {
    return this.propertyRepository.findOne({
      where: { id },
    });
  }

  async update(id: string, updatePropertyDto: UpdatePropertyDto): Promise<Property | null> {
    const property = await this.findOne(id);
    if (!property) return null;

    Object.assign(property, updatePropertyDto);
    return this.propertyRepository.save(property);
  }

  async remove(id: string): Promise<Property | null> {
    const property = await this.findOne(id);
    if (!property) return null;

    await this.propertyRepository.softDelete(id);
    return property;
  }
}
