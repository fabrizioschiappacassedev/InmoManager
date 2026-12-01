import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from '../../entities/contact.entity.js';
import { CreateContactDto } from './dto/create-contact.dto.js';
import { UpdateContactDto } from './dto/update-contact.dto.js';
import { ListContactsDto } from './dto/list-contacts.dto.js';
import { paginate } from '../../common/pagination.js';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {}

  async create(createDto: CreateContactDto): Promise<Contact> {
    const contact = this.contactRepository.create(createDto);
    return this.contactRepository.save(contact);
  }

  async findAll(listDto: ListContactsDto): Promise<{
    items: Contact[];
    meta: { page: number; limit: number; total: number; pages: number };
  }> {
    const where: Record<string, unknown> = {};
    // Search logic simplified for now - can be enhanced with ILIKE for PostgreSQL
    if (listDto.search) {
      where.firstName = listDto.search;
    }

    const [items, total] = await this.contactRepository.findAndCount({
      where,
      order: { firstName: 'ASC' },
      skip: (listDto.page - 1) * listDto.limit,
      take: listDto.limit,
    });

    return paginate(items, total, listDto);
  }

  async findOne(id: string): Promise<Contact | null> {
    return this.contactRepository.findOne({
      where: { id },
    });
  }

  async update(
    id: string,
    updateDto: UpdateContactDto,
  ): Promise<Contact | null> {
    const contact = await this.findOne(id);
    if (!contact) {
      return null;
    }
    const updated = Object.assign({}, contact, updateDto);
    return this.contactRepository.save(updated);
  }

  async remove(id: string): Promise<void> {
    await this.contactRepository.softDelete(id);
  }
}
