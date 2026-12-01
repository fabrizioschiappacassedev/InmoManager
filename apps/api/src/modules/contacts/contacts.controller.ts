import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ContactsService } from './contacts.service.js';
import { CreateContactDto } from './dto/create-contact.dto.js';
import { UpdateContactDto } from './dto/update-contact.dto.js';
import { ListContactsDto } from './dto/list-contacts.dto.js';
import { ContactResponseDto } from './dto/contact-response.dto.js';

@ApiTags('Contacts')
@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a contact' })
  @ApiResponse({ status: 201, type: ContactResponseDto })
  async create(@Body() createDto: CreateContactDto) {
    const contact = await this.contactsService.create(createDto);
    return ContactResponseDto.fromEntity(contact);
  }

  @Get()
  @ApiOperation({ summary: 'Get all contacts with pagination' })
  @ApiResponse({ status: 200, type: [ContactResponseDto] })
  async findAll(@Query() listDto: ListContactsDto) {
    const { items, meta } = await this.contactsService.findAll(listDto);
    return {
      items: items.map((c) => ContactResponseDto.fromEntity(c)),
      meta,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single contact' })
  @ApiResponse({ status: 200, type: ContactResponseDto })
  async findOne(@Param('id') id: string) {
    const contact = await this.contactsService.findOne(id);
    if (!contact) {
      return null;
    }
    return ContactResponseDto.fromEntity(contact);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a contact' })
  @ApiResponse({ status: 200, type: ContactResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateContactDto,
  ) {
    const contact = await this.contactsService.update(id, updateDto);
    if (!contact) {
      return null;
    }
    return ContactResponseDto.fromEntity(contact);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a contact (soft delete)' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id') id: string) {
    await this.contactsService.remove(id);
  }
}
