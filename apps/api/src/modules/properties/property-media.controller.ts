import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PropertyMediaService } from './property-media.service.js';
import { CreatePropertyMediaDto } from './dto/create-property-media.dto.js';
import { UpdatePropertyMediaDto } from './dto/update-property-media.dto.js';
import { PropertyMediaResponseDto } from './dto/property-media-response.dto.js';

@ApiTags('Property Media')
@Controller('properties/:propertyId/media')
export class PropertyMediaController {
  constructor(private readonly mediaService: PropertyMediaService) {}

  @Post()
  @ApiOperation({ summary: 'Create media for a property' })
  @ApiResponse({ status: 201, type: PropertyMediaResponseDto })
  async create(
    @Param('propertyId') propertyId: string,
    @Body() createDto: CreatePropertyMediaDto,
  ) {
    const media = await this.mediaService.create(
      Object.assign({}, createDto, { propertyId }),
    );
    return PropertyMediaResponseDto.fromEntity(media);
  }

  @Get()
  @ApiOperation({ summary: 'Get all media for a property' })
  @ApiResponse({ status: 200, type: [PropertyMediaResponseDto] })
  async findAll(@Param('propertyId') propertyId: string) {
    const media = await this.mediaService.findAll(propertyId);
    return media.map((m) => PropertyMediaResponseDto.fromEntity(m));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single media item' })
  @ApiResponse({ status: 200, type: PropertyMediaResponseDto })
  async findOne(@Param('id') id: string) {
    const media = await this.mediaService.findOne(id);
    if (!media) {
      return null;
    }
    return PropertyMediaResponseDto.fromEntity(media);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update media' })
  @ApiResponse({ status: 200, type: PropertyMediaResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdatePropertyMediaDto,
  ) {
    const media = await this.mediaService.update(id, updateDto);
    if (!media) {
      return null;
    }
    return PropertyMediaResponseDto.fromEntity(media);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete media (soft delete)' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id') id: string) {
    await this.mediaService.remove(id);
  }
}
