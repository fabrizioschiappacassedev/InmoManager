import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Listing } from '../../entities/listing.entity.js';
import { ListingsService } from './listings.service.js';
import { CreateListingDto } from './dto/create-listing.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { ListListingsDto } from './dto/list-listings.dto.js';
import { vi } from 'vitest';

describe('ListingsService', () => {
  let service: ListingsService;

  const mockListing = {
    id: '123e4567-e89b-12d3-a456-426614174007',
    propertyId: '123e4567-e89b-12d3-a456-426614174001',
    operation: 'sale',
    status: 'active',
    price: 150000000,
    currency: 'ARS',
    expenses: 5000000,
    expensesCurrency: 'ARS',
    titleOverride: 'Amazing apartment',
    descriptionOverride: 'Beautiful 2-bedroom apartment',
    closedReason: null,
    closedAt: null,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as Listing;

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
        ListingsService,
        {
          provide: getRepositoryToken(Listing),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ListingsService>(ListingsService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create a listing', async () => {
      const createDto: CreateListingDto = {
        propertyId: '123e4567-e89b-12d3-a456-426614174001',
        operation: 'sale',
        price: 150000000,
        currency: 'ARS',
        expenses: 5000000,
        expensesCurrency: 'ARS',
        titleOverride: 'Amazing apartment',
        descriptionOverride: 'Beautiful 2-bedroom apartment',
      };

      mockRepository.create.mockReturnValue(mockListing);
      mockRepository.save.mockResolvedValue(mockListing);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockListing);
      expect(result).toEqual(mockListing);
    });
  });

  describe('findAll', () => {
    it('should return all listings with filters', async () => {
      const listDto: ListListingsDto = {
        page: 1,
        limit: 10,
        operation: 'sale',
        status: 'active',
        propertyId: '123e4567-e89b-12d3-a456-426614174001',
      };

      mockRepository.findAndCount.mockResolvedValue([[mockListing], 1]);

      const result = await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.any(Object),
        order: { price: 'ASC' },
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({ items: [mockListing], meta: { page: 1, limit: 10, total: 1, pages: 1 } });
    });

    it('should return all listings without filters', async () => {
      const listDto: ListListingsDto = {
        page: 1,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[mockListing], 1]);

      await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        order: { price: 'ASC' },
        skip: 0,
        take: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return a single listing', async () => {
      mockRepository.findOne.mockResolvedValue(mockListing);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174007');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174007' },
      });
      expect(result).toEqual(mockListing);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a listing', async () => {
      const updateDto: UpdateListingDto = {
        price: 160000000,
        status: 'paused',
      };

      const updatedListing = structuredClone(mockListing);
      updatedListing.price = 160000000;
      updatedListing.status = 'paused';

      mockRepository.findOne.mockResolvedValue(mockListing);
      mockRepository.save.mockResolvedValue(updatedListing);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174007', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174007' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ price: 160000000, status: 'paused' }),
      );
      expect(result).toEqual(updatedListing);
    });

    it('should return null if listing not found', async () => {
      const updateDto: UpdateListingDto = { price: 160000000 };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a listing', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174007');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174007');
    });
  });
});
