import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Branch } from '../../entities/branch.entity.js';
import { CreateBranchDto } from './dto/create-branch.dto.js';
import { UpdateBranchDto } from './dto/update-branch.dto.js';
import { ListBranchesDto } from './dto/list-branches.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class BranchesService {
  constructor(
    @InjectRepository(Branch)
    private branchRepository: Repository<Branch>,
  ) {}

  async create(createDto: CreateBranchDto): Promise<Branch> {
    const branch = this.branchRepository.create(createDto);
    return this.branchRepository.save(branch);
  }

  async findAll(listDto: ListBranchesDto): Promise<{
    items: Branch[];
    meta: { page: number; limit: number; total: number; pages: number };
  }> {
    const where: Record<string, unknown> = {};
    if (listDto.isActive !== undefined) {
      where.isActive = listDto.isActive;
    }

    const [items, total] = await this.branchRepository.findAndCount({
      where,
      order: { name: 'ASC' },
      skip: (listDto.page - 1) * listDto.limit,
      take: listDto.limit,
    });

    return paginate(items, total, listDto);
  }

  async findOne(id: string): Promise<Branch | null> {
    return this.branchRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: string,
    updateDto: UpdateBranchDto,
  ): Promise<Branch | null> {
    const branch = await this.findOne(id);
    if (!branch) {
      return null;
    }
    const updated = Object.assign({}, branch, updateDto);
    return this.branchRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.branchRepository.softDelete(id);
  }
}
