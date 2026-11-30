import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PropertyMedia } from './entities/property-media.entity.js';
import { PropertyMediaService } from './property-media.service.js';
import { CreatePropertyMediaDto } from './dto/create-property-media.dto.js';
import { UpdatePropertyMediaDto } from './dto/update-property-media.dto.js';
import { vi } from 'vitest';

describe('PropertyMediaService', () => {
  let service: PropertyMediaService;

  const mockMedia = {
    id: '123e4567-e89b-12d3-a456-426614174001',
    propertyId: 'property-123',
    property: null,
    storageKey: 'photos/property-123/001.jpg',
    type: 'photo',
    mimeType: 'image/jpeg',
    sizeBytes: 1024000,
    sortOrder: 0,
    isCover: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as PropertyMedia;

  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    softDelete: vi.fn(),
    count: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropertyMediaService,
        {
          provide: getRepositoryToken(PropertyMedia),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PropertyMediaService>(PropertyMediaService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create property media', async () => {
      const createDto: CreatePropertyMediaDto = {
        propertyId: 'property-123',
        storageKey: 'photos/property-123/001.jpg',
        type: 'photo',
        mimeType: 'image/jpeg',
        sizeBytes: 1024000,
        sortOrder: 0,
        isCover: true,
      };

      mockRepository.create.mockReturnValue(mockMedia);
      mockRepository.save.mockResolvedValue(mockMedia);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockMedia);
      expect(result).toEqual(mockMedia);
    });
  });

  describe('findAll', () => {
    it('should return all media for a property', async () => {
      mockRepository.find.mockResolvedValue([mockMedia]);

      const result = await service.findAll('property-123');

      expect(mockRepository.find).toHaveBeenCalledWith({
        where: { propertyId: 'property-123' },
        order: { sortOrder: 'ASC' },
      });
      expect(result).toEqual([mockMedia]);
    });
  });

  describe('findOne', () => {
    it('should return a single media item', async () => {
      mockRepository.findOne.mockResolvedValue(mockMedia);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174001');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174001' },
      });
      expect(result).toEqual(mockMedia);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update media', async () => {
      const updateDto: UpdatePropertyMediaDto = {
        isCover: false,
      };

      const updatedMedia = structuredClone(mockMedia);
      updatedMedia.isCover = false;

      mockRepository.findOne.mockResolvedValue(mockMedia);
      mockRepository.save.mockResolvedValue(updatedMedia);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174001', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174001' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ isCover: false }),
      );
      expect(result).toEqual(updatedMedia);
    });

    it('should return null if media not found', async () => {
      const updateDto: UpdatePropertyMediaDto = { isCover: false };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete media', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174001');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174001');
    });
  });
});
