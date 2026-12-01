import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Publication } from '../../entities/publication.entity.js';
import { CreatePublicationDto } from './dto/create-publication.dto.js';
import { UpdatePublicationDto } from './dto/update-publication.dto.js';
import { ListPublicationsDto } from './dto/list-publications.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class PublicationsService {
  constructor(
    @InjectRepository(Publication)
    private publicationRepository: Repository<Publication>,
  ) {}

  async create(createDto: CreatePublicationDto): Promise<Publication> {
    const publication = this.publicationRepository.create(createDto);
    return this.publicationRepository.save(publication);
  }

  async findAll(listDto: ListPublicationsDto): Promise<{
    items: Publication[];
    meta: { page: number; limit: number; total: number; pages: number };
  }> {
    const where: Record<string, unknown> = {};
    if (listDto.status) {
      where.status = listDto.status;
    }
    if (listDto.mode) {
      where.mode = listDto.mode;
    }
    if (listDto.listingId) {
      where.listingId = listDto.listingId;
    }
    if (listDto.platformAccountId) {
      where.platformAccountId = listDto.platformAccountId;
    }

    const [items, total] = await this.publicationRepository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip: (listDto.page - 1) * listDto.limit,
      take: listDto.limit,
    });

    return paginate(items, total, listDto);
  }

  async findOne(id: string): Promise<Publication | null> {
    return this.publicationRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: string,
    updateDto: UpdatePublicationDto,
  ): Promise<Publication | null> {
    const publication = await this.findOne(id);
    if (!publication) {
      return null;
    }
    const updated = Object.assign({}, publication, updateDto);
    return this.publicationRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.publicationRepository.softDelete(id);
  }
}
