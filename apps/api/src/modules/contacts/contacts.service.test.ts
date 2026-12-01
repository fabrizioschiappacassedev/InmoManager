import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Contact } from '../../entities/contact.entity.js';
import { ContactsService } from './contacts.service.js';
import { CreateContactDto } from './dto/create-contact.dto.js';
import { UpdateContactDto } from './dto/update-contact.dto.js';
import { ListContactsDto } from './dto/list-contacts.dto.js';
import { vi } from 'vitest';

describe('ContactsService', () => {
  let service: ContactsService;

  const mockContact: Contact = {
    id: '123e4567-e89b-12d3-a456-426614174003',
    firstName: 'Juan',
    lastName: 'Pérez',
    companyName: 'Empresa SA',
    email: 'juan@example.com',
    phone: '5411-1234-5678',
    whatsapp: '5411-9876-5432',
    taxId: '20-12345678-9',
    roles: ['owner', 'lead'],
    notes: 'VIP client',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    deletedAt: null,
  } as unknown as Contact;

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
        ContactsService,
        {
          provide: getRepositoryToken(Contact),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ContactsService>(ContactsService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('should create a contact', async () => {
      const createDto: CreateContactDto = {
        firstName: 'Juan',
        lastName: 'Pérez',
        companyName: 'Empresa SA',
        email: 'juan@example.com',
        phone: '5411-1234-5678',
        whatsapp: '5411-9876-5432',
        taxId: '20-12345678-9',
        roles: ['owner', 'lead'],
        notes: 'VIP client',
      };

      mockRepository.create.mockReturnValue(mockContact);
      mockRepository.save.mockResolvedValue(mockContact);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockContact);
      expect(result).toEqual(mockContact);
    });
  });

  describe('findAll', () => {
    it('should return all contacts with filters', async () => {
      const listDto: ListContactsDto = {
        page: 1,
        limit: 10,
        role: 'owner',
        search: 'Juan',
      };

      mockRepository.findAndCount.mockResolvedValue([[mockContact], 1]);

      const result = await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: expect.any(Object),
        order: { firstName: 'ASC' },
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({ items: [mockContact], meta: { page: 1, limit: 10, total: 1, pages: 1 } });
    });

    it('should return all contacts without filters', async () => {
      const listDto: ListContactsDto = {
        page: 1,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[mockContact], 1]);

      await service.findAll(listDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: {},
        order: { firstName: 'ASC' },
        skip: 0,
        take: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return a single contact', async () => {
      mockRepository.findOne.mockResolvedValue(mockContact);

      const result = await service.findOne('123e4567-e89b-12d3-a456-426614174003');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174003' },
      });
      expect(result).toEqual(mockContact);
    });

    it('should return null if not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a contact', async () => {
      const updateDto: UpdateContactDto = {
        firstName: 'Juan Updated',
      };

      const updatedContact = structuredClone(mockContact);
      updatedContact.firstName = 'Juan Updated';

      mockRepository.findOne.mockResolvedValue(mockContact);
      mockRepository.save.mockResolvedValue(updatedContact);

      const result = await service.update('123e4567-e89b-12d3-a456-426614174003', updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '123e4567-e89b-12d3-a456-426614174003' },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ firstName: 'Juan Updated' }),
      );
      expect(result).toEqual(updatedContact);
    });

    it('should return null if contact not found', async () => {
      const updateDto: UpdateContactDto = { firstName: 'Updated' };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update('non-existent-id', updateDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should soft delete a contact', async () => {
      mockRepository.softDelete.mockResolvedValue({ affected: 1 });

      await service.remove('123e4567-e89b-12d3-a456-426614174003');

      expect(mockRepository.softDelete).toHaveBeenCalledWith('123e4567-e89b-12d3-a456-426614174003');
    });
  });
});
