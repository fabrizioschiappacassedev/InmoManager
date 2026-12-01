import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity.js';
import { Branch } from '../../entities/branch.entity.js';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { ListUsersDto } from './dto/list-users.dto.js';
import { vi } from 'vitest';
import * as bcrypt from 'bcryptjs';

describe('UsersService', () => {
  let service: UsersService;

  const mockUser = {
    id: '123e4567-e89b-12d3-a456-426614174009',
    email: 'admin@inmomanager.com',
    passwordHash: '$2a$10$hashedpassword',
    name: 'Admin User',
    isActive: true,
    branches: [{ id: '123e4567-e89b-12d3-a456-426614174002' }],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as User;

  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    findAndCount: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    softDelete: vi.fn(),
  };

  const mockBranchRepository = {
    findByIds: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(Branch),
          useValue: mockBranchRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create a user with hashed password', async () => {
      const createDto: CreateUserDto = {
        email: 'admin@inmomanager.com',
        password: 'password123',
        name: 'Admin User',
        isActive: true,
        branchIds: ['123e4567-e89b-12d3-a456-426614174002'],
      };

      const hashedPassword = await bcrypt.hash('password123', 10);
      const userToSave = {
        id: mockUser.id,
        email: mockUser.email,
        passwordHash: hashedPassword,
        name: mockUser.name,
        isActive: mockUser.isActive,
        branches: mockUser.branches,
        createdAt: mockUser.createdAt,
        updatedAt: mockUser.updatedAt,
        deletedAt: mockUser.deletedAt,
      } as unknown as User;

      mockBranchRepository.findByIds.mockResolvedValue([{ id: '123e4567-e89b-12d3-a456-426614174002' }]);
      mockRepository.create.mockReturnValue(userToSave);
      mockRepository.save.mockResolvedValue(userToSave);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          email: 'admin@inmomanager.com',
          passwordHash: expect.any(String),
          name: 'Admin User',
        }),
      );
      expect(mockRepository.save).toHaveBeenCalledWith(userToSave);
      expect(result).toEqual(userToSave);
    });
  });

  describe('findAll', () => {
    it('should return all users with filters', async () => {
      const listDto: ListUsersDto = {
        page: 1,
        limit: 10,
        isActive: true,
        search: 'admin',
      };

      mockRepository.findAndCount.mockResolvedValue([[mockUser], 1]);

      const result = await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.any(Object),
        relations: ['branches'],
        order: { name: 'ASC' },
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({ items: [mockUser], meta: { page: 1, limit: 10, total: 1, pages: 1 } });
    });

    it('should return all users without filters', async () => {
      const listDto: ListUsersDto = {
        page: 1,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[mockUser], 1]);

      await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        relations: ['branches'],
        order: { name: 'ASC' },
        skip: 0,
        take: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return a single user', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174009');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174009' },
        relations: ['branches'],
      });
      expect(result).toEqual(mockUser);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const updateDto: UpdateUserDto = {
        name: 'Admin User Updated',
      };

      const updatedUser = structuredClone(mockUser);
      updatedUser.name = 'Admin User Updated';

      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.save.mockResolvedValue(updatedUser);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174009', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174009' },
        relations: ['branches'],
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Admin User Updated' }),
      );
      expect(result).toEqual(updatedUser);
    });

    it('should return null if user not found', async () => {
      const updateDto: UpdateUserDto = { name: 'Updated' };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a user', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174009');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174009');
    });
  });
});
