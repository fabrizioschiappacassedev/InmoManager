import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Publication } from '../../entities/publication.entity.js';
import { PublicationsService } from './publications.service.js';
import { CreatePublicationDto } from './dto/create-publication.dto.js';
import { UpdatePublicationDto } from './dto/update-publication.dto.js';
import { ListPublicationsDto } from './dto/list-publications.dto.js';
import { vi } from 'vitest';

describe('PublicationsService', () => {
  let service: PublicationsService;

  const mockPublication = {
    id: '123e4567-e89b-12d3-a456-426614174008',
    listingId: '123e4567-e89b-12d3-a456-426614174007',
    platformAccountId: '123e4567-e89b-12d3-a456-426614174006',
    status: 'published',
    mode: 'manual',
    externalId: 'ext-123',
    externalUrl: 'https://instagram.com/p/abc123',
    lastSyncedAt: new Date('2024-01-01'),
    lastError: null,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as Publication;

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
        PublicationsService,
        {
          provide: getRepositoryToken(Publication),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PublicationsService>(PublicationsService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create a publication', async () => {
      const createDto: CreatePublicationDto = {
        listingId: '123e4567-e89b-12d3-a456-426614174007',
        platformAccountId: '123e4567-e89b-12d3-a456-426614174006',
        status: 'published',
        mode: 'manual',
        externalId: 'ext-123',
        externalUrl: 'https://instagram.com/p/abc123',
      };

      mockRepository.create.mockReturnValue(mockPublication);
      mockRepository.save.mockResolvedValue(mockPublication);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockPublication);
      expect(result).toEqual(mockPublication);
    });
  });

  describe('findAll', () => {
    it('should return all publications with filters', async () => {
      const listDto: ListPublicationsDto = {
        page: 1,
        limit: 10,
        status: 'published',
        mode: 'manual',
        listingId: '123e4567-e89b-12d3-a456-426614174007',
      };

      mockRepository.findAndCount.mockResolvedValue([[mockPublication], 1]);

      const result = await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.any(Object),
        order: { createdAt: 'DESC' },
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({ items: [mockPublication], meta: { page: 1, limit: 10, total: 1, pages: 1 } });
    });

    it('should return all publications without filters', async () => {
      const listDto: ListPublicationsDto = {
        page: 1,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[mockPublication], 1]);

      await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        order: { createdAt: 'DESC' },
        skip: 0,
        take: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return a single publication', async () => {
      mockRepository.findOne.mockResolvedValue(mockPublication);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174008');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174008' },
      });
      expect(result).toEqual(mockPublication);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a publication', async () => {
      const updateDto: UpdatePublicationDto = {
        status: 'failed',
        lastError: 'API error',
      };

      const updatedPublication = structuredClone(mockPublication);
      updatedPublication.status = 'failed';
      updatedPublication.lastError = 'API error';

      mockRepository.findOne.mockResolvedValue(mockPublication);
      mockRepository.save.mockResolvedValue(updatedPublication);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174008', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174008' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ status: 'failed', lastError: 'API error' }),
      );
      expect(result).toEqual(updatedPublication);
    });

    it('should return null if publication not found', async () => {
      const updateDto: UpdatePublicationDto = { status: 'failed' };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a publication', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174008');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174008');
    });
  });
});
