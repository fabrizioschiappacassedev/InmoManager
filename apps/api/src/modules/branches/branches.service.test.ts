import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Branch } from '../../entities/branch.entity.js';
import { BranchesService } from './branches.service.js';
import { CreateBranchDto } from './dto/create-branch.dto.js';
import { UpdateBranchDto } from './dto/update-branch.dto.js';
import { ListBranchesDto } from './dto/list-branches.dto.js';
import { vi } from 'vitest';

describe('BranchesService', () => {
  let service: BranchesService;

  const mockBranch: Branch = {
    id: '123e4567-e89b-12d3-a456-426614174002',
    code: 'CEN',
    name: 'Central',
    address: {
      street: 'Av. Corrientes',
      number: '1234',
      floor: '3',
      unit: 'A',
      neighborhood: 'Palermo',
      city: 'Buenos Aires',
      province: 'Buenos Aires',
      postalCode: 'C1414',
      lat: -34.588,
      lng: -58.429,
    },
    phone: '5411-1234-5678',
    email: 'central@inmo.com',
    whatsapp: '5411-9876-5432',
    openingHours: { monday: '9-18', tuesday: '9-18' },
    isActive: true,
    isMain: true,
    propertySeq: 0,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  };

  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    findAndCount: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    softDelete: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BranchesService,
        {
          provide: getRepositoryToken(Branch),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<BranchesService>(BranchesService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create a branch', async () => {
      const createDto: CreateBranchDto = {
        code: 'CEN',
        name: 'Central',
        address: {
          street: 'Av. Corrientes',
          number: '1234',
          floor: '3',
          unit: 'A',
          neighborhood: 'Palermo',
          city: 'Buenos Aires',
          province: 'Buenos Aires',
          postalCode: 'C1414',
          lat: -34.588,
          lng: -58.429,
        },
        phone: '5411-1234-5678',
        email: 'central@inmo.com',
        whatsapp: '5411-9876-5432',
        openingHours: { monday: '9-18' },
        isActive: true,
        isMain: true,
      };

      mockRepository.create.mockReturnValue(mockBranch);
      mockRepository.save.mockResolvedValue(mockBranch);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockBranch);
      expect(result).toEqual(mockBranch);
    });
  });

  describe('findAll', () => {
    it('should return all branches with filters', async () => {
      const listDto: ListBranchesDto = {
        page: 1,
        limit: 10,
        isActive: true,
        city: 'Buenos Aires',
      };

      mockRepository.findAndCount.mockResolvedValue([[mockBranch], 1]);

      const result = await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: { isActive: true },
        order: { name: 'ASC' },
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({ items: [mockBranch], meta: { page: 1, limit: 10, total: 1, pages: 1 } });
    });

    it('should return all branches without filters', async () => {
      const listDto: ListBranchesDto = {
        page: 1,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[mockBranch], 1]);

      await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        order: { name: 'ASC' },
        skip: 0,
        take: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return a single branch', async () => {
      mockRepository.findOne.mockResolvedValue(mockBranch);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174002');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174002' },
      });
      expect(result).toEqual(mockBranch);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a branch', async () => {
      const updateDto: UpdateBranchDto = {
        name: 'Central Updated',
      };

      const updatedBranch = structuredClone(mockBranch);
      updatedBranch.name = 'Central Updated';

      mockRepository.findOne.mockResolvedValue(mockBranch);
      mockRepository.save.mockResolvedValue(updatedBranch);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174002', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174002' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Central Updated' }),
      );
      expect(result).toEqual(updatedBranch);
    });

    it('should return null if branch not found', async () => {
      const updateDto: UpdateBranchDto = { name: 'Updated' };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a branch', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174002');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174002');
    });
  });
});
