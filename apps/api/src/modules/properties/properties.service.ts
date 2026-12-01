import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from '../../entities/property.entity.js';
import { Branch } from '../../entities/branch.entity.js';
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
    return this.propertyRepository.manager.transaction(async (manager) => {
      const branch = await manager.findOne(Branch, {
        where: { id: createPropertyDto.branchId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!branch) {
        throw new NotFoundException(
          `Branch ${createPropertyDto.branchId} not found`,
        );
      }

      branch.propertySeq += 1;
      await manager.save(branch);

      const code = `${branch.code}-${String(branch.propertySeq).padStart(4, '0')}`;
      const property = manager.create(
        Property,
        Object.assign({}, createPropertyDto, { code }),
      );
      return manager.save(property);
    });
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
