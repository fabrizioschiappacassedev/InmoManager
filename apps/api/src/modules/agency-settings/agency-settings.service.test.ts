import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AgencySettings } from '../../entities/agency-settings.entity.js';
import { AgencySettingsService } from './agency-settings.service.js';
import { UpdateAgencySettingsDto } from './dto/update-agency-settings.dto.js';
import { vi } from 'vitest';

describe('AgencySettingsService', () => {
  let service: AgencySettingsService;

  const mockSettings: AgencySettings = {
    id: '123e4567-e89b-12d3-a456-426614174004',
    name: 'InmoManager',
    legalName: 'InmoManager SA',
    taxId: '30-12345678-9',
    logoKey: 'logos/logo.png',
    logoDarkKey: 'logos/logo-dark.png',
    faviconKey: 'logos/favicon.png',
    primaryColor: '#3B82F6',
    secondaryColor: '#1E40AF',
    accentColor: '#10B981',
    email: 'info@inmomanager.com',
    phone: '5411-1234-5678',
    whatsapp: '5411-9876-5432',
    website: 'https://inmomanager.com',
    socials: { instagram: '@inmomanager', facebook: 'inmomanager' },
    defaultCurrency: 'ARS',
    timezone: 'America/Argentina/Buenos_Aires',
    listingFooter: 'Todas las propiedades están sujetas a verificación.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as AgencySettings;

  const mockRepository = {
    findOne: vi.fn(),
    save: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AgencySettingsService,
        {
          provide: getRepositoryToken(AgencySettings),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<AgencySettingsService>(AgencySettingsService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('get', () => {
    it('should return the agency settings', async () => {
      mockRepository.findOne.mockResolvedValue(mockSettings);

      const result = await service.get();

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { singleton: true },
      });
      expect(result).toEqual(mockSettings);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.get();

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update the agency settings', async () => {
      const updateDto: UpdateAgencySettingsDto = {
        name: 'InmoManager Updated',
        email: 'updated@inmomanager.com',
      };

      const updatedSettings = structuredClone(mockSettings);
      updatedSettings.name = 'InmoManager Updated';
      updatedSettings.email = 'updated@inmomanager.com';

      mockRepository.findOne.mockResolvedValue(mockSettings);
      mockRepository.save.mockResolvedValue(updatedSettings);

      const result = await service.update(updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { singleton: true },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'InmoManager Updated' }),
      );
      expect(result).toEqual(updatedSettings);
    });

    it('should return null if settings not found', async () => {
      const updateDto: UpdateAgencySettingsDto = { name: 'Updated' };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update(updateDto);

      expect(result).toBeNull();
    });
  });
});
