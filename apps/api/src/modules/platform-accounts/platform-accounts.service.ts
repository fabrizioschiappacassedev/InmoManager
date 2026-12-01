import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlatformAccount } from '../../entities/platform-account.entity.js';
import { CreatePlatformAccountDto } from './dto/create-platform-account.dto.js';
import { UpdatePlatformAccountDto } from './dto/update-platform-account.dto.js';
import { ListPlatformAccountsDto } from './dto/list-platform-accounts.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class PlatformAccountsService {
  constructor(
    @InjectRepository(PlatformAccount)
    private accountRepository: Repository<PlatformAccount>,
  ) {}

  async create(createDto: CreatePlatformAccountDto): Promise<PlatformAccount> {
    const account = this.accountRepository.create(createDto);
    return this.accountRepository.save(account);
  }

  async findAll(listDto: ListPlatformAccountsDto): Promise<{
    items: PlatformAccount[];
    meta: { page: number; limit: number; total: number; pages: number };
  }> {
    const where: Record<string, unknown> = {};
    if (listDto.isActive !== undefined) {
      where.isActive = listDto.isActive;
    }
    if (listDto.platformId) {
      where.platformId = listDto.platformId;
    }
    if (listDto.branchId) {
      where.branchId = listDto.branchId;
    }

    const [items, total] = await this.accountRepository.findAndCount({
      where,
      order: { displayName: 'ASC' },
      skip: (listDto.page - 1) * listDto.limit,
      take: listDto.limit,
    });

    return paginate(items, total, listDto);
  }

  async findOne(id: string): Promise<PlatformAccount | null> {
    return this.accountRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: string,
    updateDto: UpdatePlatformAccountDto,
  ): Promise<PlatformAccount | null> {
    const account = await this.findOne(id);
    if (!account) {
      return null;
    }
    const updated = Object.assign({}, account, updateDto);
    return this.accountRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.accountRepository.softDelete(id);
  }
}
