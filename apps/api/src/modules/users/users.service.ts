import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity.js';
import { Branch } from '../../entities/branch.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { ListUsersDto } from './dto/list-users.dto.js';
import { paginate } from '../../common/pagination.js';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Branch)
    private branchRepository: Repository<Branch>,
  ) {}

  async create(createDto: CreateUserDto): Promise<User> {
    const { password, branchIds, ...userData } = createDto;
    const passwordHash = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      ...userData,
      passwordHash,
    });

    if (branchIds && branchIds.length > 0) {
      const branches = await this.branchRepository.findByIds(branchIds);
      user.branches = branches;
    }

    return this.userRepository.save(user);
  }

  async findAll(listDto: ListUsersDto): Promise<{
    items: User[];
    meta: { page: number; limit: number; total: number; pages: number };
  }> {
    const where: Record<string, unknown> = {};
    if (listDto.isActive !== undefined) {
      where.isActive = listDto.isActive;
    }
    if (listDto.search) {
      where.name = listDto.search;
    }

    const [items, total] = await this.userRepository.findAndCount({
      where,
      relations: ['branches'],
      order: { name: 'ASC' },
      skip: (listDto.page - 1) * listDto.limit,
      take: listDto.limit,
    });

    return paginate(items, total, listDto);
  }

  async findOne(id: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
      relations: ['branches'],
    });
  }

  async update(
    id: string,
    updateDto: UpdateUserDto,
  ): Promise<User | null> {
    const user = await this.findOne(id);
    if (!user) {
      return null;
    }
    const updated = Object.assign({}, user, updateDto);
    return this.userRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.userRepository.softDelete(id);
  }
}
