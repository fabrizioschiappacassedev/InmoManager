import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Listing } from '../../entities/listing.entity.js';
import { CreateListingDto } from './dto/create-listing.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { ListListingsDto } from './dto/list-listings.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class ListingsService {
  constructor(
    @InjectRepository(Listing)
    private listingRepository: Repository<Listing>,
  ) {}

  async create(createDto: CreateListingDto): Promise<Listing> {
    const listing = this.listingRepository.create(createDto);
    return this.listingRepository.save(listing);
  }

  async findAll(listDto: ListListingsDto): Promise<{
    items: Listing[];
    meta: { page: number; limit: number; total: number; pages: number };
  }> {
    const where: Record<string, unknown> = {};
    if (listDto.operation) {
      where.operation = listDto.operation;
    }
    if (listDto.status) {
      where.status = listDto.status;
    }
    if (listDto.propertyId) {
      where.propertyId = listDto.propertyId;
    }
    if (listDto.currency) {
      where.currency = listDto.currency;
    }

    const [items, total] = await this.listingRepository.findAndCount({
      where,
      order: { price: 'ASC' },
      skip: (listDto.page - 1) * listDto.limit,
      take: listDto.limit,
    });

    return paginate(items, total, listDto);
  }

  async findOne(id: string): Promise<Listing | null> {
    return this.listingRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: string,
    updateDto: UpdateListingDto,
  ): Promise<Listing | null> {
    const listing = await this.findOne(id);
    if (!listing) {
      return null;
    }
    const updated = Object.assign({}, listing, updateDto);
    return this.listingRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.listingRepository.softDelete(id);
  }
}
