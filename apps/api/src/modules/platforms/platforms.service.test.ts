import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Platform } from '../../entities/platform.entity.js';
import { PlatformsService } from './platforms.service.js';
import { vi } from 'vitest';

describe('PlatformsService', () => {
  let service: PlatformsService;

  const mockPlatform = {
    id: '123e4567-e89b-12d3-a456-426614174005',
    code: 'instagram',
    name: 'Instagram',
    type: 'social',
    supportedModes: ['api', 'manual'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as Platform;

  const mockRepository = {
    find: vi.fn(),
    findOne: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PlatformsService,
        {
          provide: getRepositoryToken(Platform),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PlatformsService>(PlatformsService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all platforms', async () => {
      mockRepository.find.mockResolvedValue([mockPlatform]);

      const result = await service.findAll();

      expect(mockRepository.find).toHaveBeenCalledWith({
        order: { name: 'ASC' },
      });
      expect(result).toEqual([mockPlatform]);
    });

    it('should return empty array if no platforms', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a single platform', async () => {
      mockRepository.findOne.mockResolvedValue(mockPlatform);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174005');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174005' },
      });
      expect(result).toEqual(mockPlatform);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('findByCode', () => {
    it('should return a platform by code', async () => {
      mockRepository.findOne.mockResolvedValue(mockPlatform);

      const result = await service.findByCode('instagram');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { code: 'instagram' },
      });
      expect(result).toEqual(mockPlatform);
    });

    it('should return null if code not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findByCode('non-existent');

      expect(result).toBeNull();
    });
  });
});
