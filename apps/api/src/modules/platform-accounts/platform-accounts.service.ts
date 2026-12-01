import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlatformAccount } from '../../entities/platform-account.entity.js';
import { EncryptionService } from '../../common/encryption.service.js';
import { CreatePlatformAccountDto } from './dto/create-platform-account.dto.js';
import { UpdatePlatformAccountDto } from './dto/update-platform-account.dto.js';
import { ListPlatformAccountsDto } from './dto/list-platform-accounts.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class PlatformAccountsService {
  constructor(
    @InjectRepository(PlatformAccount)
    private accountRepository: Repository<PlatformAccount>,
    private readonly encryptionService: EncryptionService,
  ) {}

  async create(createDto: CreatePlatformAccountDto): Promise<PlatformAccount> {
    const { credentials, ...rest } = createDto;
    const account = this.accountRepository.create({
      ...rest,
      credentials: credentials
        ? this.encryptionService.encrypt(JSON.stringify(credentials))
        : null,
    });
    return this.accountRepository.save(account);
  }

  getCredentials(account: PlatformAccount): Record<string, string> | null {
    if (!account.credentials) {
      return null;
    }
    return JSON.parse(this.encryptionService.decrypt(account.credentials));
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
    const { credentials, ...rest } = updateDto;
    const updated = Object.assign({}, account, rest);
    if (credentials !== undefined) {
      updated.credentials = credentials
        ? this.encryptionService.encrypt(JSON.stringify(credentials))
        : null;
    }
    return this.accountRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.accountRepository.softDelete(id);
  }
}
