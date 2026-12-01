import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PlatformAccount } from '../../entities/platform-account.entity.js';
import { PlatformAccountsService } from './platform-accounts.service.js';
import { EncryptionService } from '../../common/encryption.service.js';
import { CreatePlatformAccountDto } from './dto/create-platform-account.dto.js';
import { UpdatePlatformAccountDto } from './dto/update-platform-account.dto.js';
import { ListPlatformAccountsDto } from './dto/list-platform-accounts.dto.js';
import { vi } from 'vitest';

describe('PlatformAccountsService', () => {
  let service: PlatformAccountsService;

  const mockAccount = {
    id: '123e4567-e89b-12d3-a456-426614174006',
    platformId: '123e4567-e89b-12d3-a456-426614174005',
    branchId: '123e4567-e89b-12d3-a456-426614174002',
    displayName: 'Instagram Main',
    credentials: 'encrypted-payload',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as PlatformAccount;

  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    findAndCount: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    softDelete: vi.fn(),
  };

  const mockEncryptionService = {
    encrypt: vi.fn((value: string) => `encrypted:${value}`),
    decrypt: vi.fn((value: string) => value.replace('encrypted:', '')),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PlatformAccountsService,
        {
          provide: getRepositoryToken(PlatformAccount),
          useValue: mockRepository,
        },
        {
          provide: EncryptionService,
          useValue: mockEncryptionService,
        },
      ],
    }).compile();

    service = module.get<PlatformAccountsService>(PlatformAccountsService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create a platform account', async () => {
      const createDto: CreatePlatformAccountDto = {
        platformId: '123e4567-e89b-12d3-a456-426614174005',
        branchId: '123e4567-e89b-12d3-a456-426614174002',
        displayName: 'Instagram Main',
        credentials: { username: 'user', password: 'pass' },
        isActive: true,
      };

      mockRepository.create.mockReturnValue(mockAccount);
      mockRepository.save.mockResolvedValue(mockAccount);

      const result = await service.create(createDto);

      expect(mockEncryptionService.encrypt).toHaveBeenCalledWith(
        JSON.stringify(createDto.credentials),
      );
      expect(mockRepository.create).toHaveBeenCalledWith({
        platformId: createDto.platformId,
        branchId: createDto.branchId,
        displayName: createDto.displayName,
        isActive: createDto.isActive,
        credentials: `encrypted:${JSON.stringify(createDto.credentials)}`,
      });
      expect(mockRepository.save).toHaveBeenCalledWith(mockAccount);
      expect(result).toEqual(mockAccount);
    });
  });

  describe('findAll', () => {
    it('should return all platform accounts with filters', async () => {
      const listDto: ListPlatformAccountsDto = {
        page: 1,
        limit: 10,
        isActive: true,
        platformId: '123e4567-e89b-12d3-a456-426614174005',
      };

      mockRepository.findAndCount.mockResolvedValue([[mockAccount], 1]);

      const result = await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.any(Object),
        order: { displayName: 'ASC' },
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({ items: [mockAccount], meta: { page: 1, limit: 10, total: 1, pages: 1 } });
    });

    it('should return all platform accounts without filters', async () => {
      const listDto: ListPlatformAccountsDto = {
        page: 1,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[mockAccount], 1]);

      await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        order: { displayName: 'ASC' },
        skip: 0,
        take: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return a single platform account', async () => {
      mockRepository.findOne.mockResolvedValue(mockAccount);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174006');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174006' },
      });
      expect(result).toEqual(mockAccount);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a platform account', async () => {
      const updateDto: UpdatePlatformAccountDto = {
        displayName: 'Instagram Main Updated',
      };

      const updatedAccount = structuredClone(mockAccount);
      updatedAccount.displayName = 'Instagram Main Updated';

      mockRepository.findOne.mockResolvedValue(mockAccount);
      mockRepository.save.mockResolvedValue(updatedAccount);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174006', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174006' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ displayName: 'Instagram Main Updated' }),
      );
      expect(result).toEqual(updatedAccount);
    });

    it('should return null if account not found', async () => {
      const updateDto: UpdatePlatformAccountDto = { displayName: 'Updated' };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a platform account', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174006');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174006');
    });
  });
});
