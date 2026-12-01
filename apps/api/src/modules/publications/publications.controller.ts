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
import { PublicationsService } from './publications.service.js';
import { CreatePublicationDto } from './dto/create-publication.dto.js';
import { UpdatePublicationDto } from './dto/update-publication.dto.js';
import { ListPublicationsDto } from './dto/list-publications.dto.js';
import { PublicationResponseDto } from './dto/publication-response.dto.js';

@ApiTags('Publications')
@Controller('publications')
export class PublicationsController {
  constructor(private readonly publicationsService: PublicationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a publication' })
  @ApiResponse({ status: 201, type: PublicationResponseDto })
  async create(@Body() createDto: CreatePublicationDto) {
    const publication = await this.publicationsService.create(createDto);
    return PublicationResponseDto.fromEntity(publication);
  }

  @Get()
  @ApiOperation({ summary: 'Get all publications with pagination' })
  @ApiResponse({ status: 200, type: [PublicationResponseDto] })
  async findAll(@Query() listDto: ListPublicationsDto) {
    const { items, meta } = await this.publicationsService.findAll(listDto);
    return {
      items: items.map((p) => PublicationResponseDto.fromEntity(p)),
      meta,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single publication' })
  @ApiResponse({ status: 200, type: PublicationResponseDto })
  async findOne(@Param('id') id: string) {
    const publication = await this.publicationsService.findOne(id);
    if (!publication) {
      return null;
    }
    return PublicationResponseDto.fromEntity(publication);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a publication' })
  @ApiResponse({ status: 200, type: PublicationResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdatePublicationDto,
  ) {
    const publication = await this.publicationsService.update(id, updateDto);
    if (!publication) {
      return null;
    }
    return PublicationResponseDto.fromEntity(publication);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a publication (soft delete)' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id') id: string) {
    await this.publicationsService.remove(id);
  }
}
