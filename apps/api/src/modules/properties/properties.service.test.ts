import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Property } from '../../entities/property.entity.js';
import { Branch } from '../../entities/branch.entity.js';
import { PropertiesService } from './properties.service.js';
import { CreatePropertyDto } from './dto/create-property.dto.js';
import { UpdatePropertyDto } from './dto/update-property.dto.js';
import { ListPropertiesDto } from './dto/list-properties.dto.js';
import { vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

describe('PropertiesService', () => {
  let service: PropertiesService;

  const mockProperty: Property = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    code: 'CEN-0042',
    type: 'apartment',
    branchId: 'branch-123',
    ownerId: null,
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
    hideExactAddress: false,
    coveredArea: 85,
    totalArea: 100,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 2,
    garages: 1,
    ageYears: 10,
    amenities: ['balcony', 'pool'],
    description: 'Nice apartment',
    internalNotes: 'Owner motivated',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  };

  const mockBranch = {
    id: 'branch-123',
    code: 'CEN',
    name: 'Casa Central',
    propertySeq: 41,
  } as unknown as Branch;

  const mockManager = {
    findOne: vi.fn(),
    save: vi.fn(),
    create: vi.fn(),
  };

  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    softDelete: vi.fn(),
    count: vi.fn(),
    manager: {
      transaction: vi.fn((cb: (m: typeof mockManager) => unknown) =>
        cb(mockManager),
      ),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropertiesService,
        {
          provide: getRepositoryToken(Property),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PropertiesService>(PropertiesService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    const createDto: CreatePropertyDto = {
      type: 'apartment',
      branchId: 'branch-123',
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
      coveredArea: 85,
      totalArea: 100,
      rooms: 3,
      bedrooms: 2,
      bathrooms: 2,
      garages: 1,
      ageYears: 10,
      amenities: ['balcony', 'pool'],
      description: 'Nice apartment',
      internalNotes: 'Owner motivated',
    };

    it('should create a property with generated code', async () => {
      mockManager.findOne.mockResolvedValue(Object.assign({}, mockBranch));
      mockManager.save
        .mockResolvedValueOnce(
          Object.assign({}, mockBranch, { propertySeq: 42 }),
        )
        .mockResolvedValueOnce(mockProperty);
      mockManager.create.mockReturnValue(mockProperty);

      const result = await service.create(createDto);

      expect(mockManager.findOne).toHaveBeenCalledWith(Branch, {
        where: { id: 'branch-123' },
        lock: { mode: 'pessimistic_write' },
      });
      expect(mockManager.create).toHaveBeenCalledWith(
        Property,
        Object.assign({}, createDto, { code: 'CEN-0042' }),
      );
      expect(result).toEqual(mockProperty);
    });

    it('should throw NotFoundException when branch does not exist', async () => {
      mockManager.findOne.mockResolvedValue(null);

      await expect(service.create(createDto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findAll', () => {
    it('should return paginated properties', async () => {
      const query: ListPropertiesDto = { page: 1, limit: 20 };
      const mockProperties = [mockProperty];

      mockRepository.find.mockResolvedValue(mockProperties);
      mockRepository.count.mockResolvedValue(1);

      const result = await service.findAll(query);

      expect(mockRepository.find).toHaveBeenCalled();
      expect(mockRepository.count).toHaveBeenCalled();
      expect(result.items).toEqual(mockProperties);
      expect(result.meta).toEqual({
        page: 1,
        limit: 20,
        total: 1,
        pages: 1,
      });
    });

    it('should filter by type', async () => {
      const query: ListPropertiesDto = { page: 1, limit: 20, type: 'apartment' };

      mockRepository.find.mockResolvedValue([mockProperty]);
      mockRepository.count.mockResolvedValue(1);

      await service.findAll(query);

      expect(mockRepository.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            type: 'apartment',
          }),
        }),
      );
    });

    it('should filter by branchId', async () => {
      const query: ListPropertiesDto = { page: 1, limit: 20, branchId: 'branch-123' };

      mockRepository.find.mockResolvedValue([mockProperty]);
      mockRepository.count.mockResolvedValue(1);

      await service.findAll(query);

      expect(mockRepository.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            branchId: 'branch-123',
          }),
        }),
      );
    });
  });

  describe('findOne', () => {
    it('should return a property by id', async () => {
      mockRepository.findOne.mockResolvedValue(mockProperty);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174000');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174000' },
      });
      expect(result).toEqual(mockProperty);
    });

    it('should return null if property not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a property', async () => {
      const updateDto: UpdatePropertyDto = {
        description: 'Updated description',
      };

      const updatedProperty = structuredClone(mockProperty);
      updatedProperty.description = 'Updated description';
      mockRepository.findOne.mockResolvedValue(mockProperty);
      mockRepository.save.mockResolvedValue(updatedProperty);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174000', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174000' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ description: 'Updated description' }),
      );
      expect(result).toEqual(updatedProperty);
    });

    it('should return null if property not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', { description: 'test' });

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a property', async () => {
      mockRepository.findOne.mockResolvedValue(mockProperty);
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174000');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174000' },
      });
      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174000');
    });

    it('should return null if property not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.remove('non-existent-id');

      expect(result).toBeNull();
    });
  });
});
