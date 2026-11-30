import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { PropertiesService } from './properties.service.js';
import { CreatePropertyDto } from './dto/create-property.dto.js';
import { UpdatePropertyDto } from './dto/update-property.dto.js';
import { ListPropertiesDto } from './dto/list-properties.dto.js';
import { PropertyResponseDto } from './dto/property-response.dto.js';
import { ListPropertiesResponseDto } from './dto/list-properties-response.dto.js';

@ApiTags('properties')
@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new property' })
  @ApiResponse({ status: 201, type: PropertyResponseDto })
  async create(@Body() createPropertyDto: CreatePropertyDto): Promise<PropertyResponseDto> {
    const property = await this.propertiesService.create(createPropertyDto);
    return PropertyResponseDto.fromEntity(property);
  }

  @Get()
  @ApiOperation({ summary: 'List all properties with pagination and filters' })
  @ApiResponse({ status: 200, type: ListPropertiesResponseDto })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'type', required: false, enum: ['apartment', 'house', 'ph', 'land', 'office', 'commercial', 'garage'] })
  @ApiQuery({ name: 'branchId', required: false })
  @ApiQuery({ name: 'city', required: false })
  @ApiQuery({ name: 'neighborhood', required: false })
  async findAll(@Query() query: ListPropertiesDto): Promise<ListPropertiesResponseDto> {
    const result = await this.propertiesService.findAll(query);
    return {
      items: result.items.map((p) => PropertyResponseDto.fromEntity(p)),
      meta: result.meta,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a property by ID' })
  @ApiResponse({ status: 200, type: PropertyResponseDto })
  @ApiResponse({ status: 404, description: 'Property not found' })
  @ApiParam({ name: 'id', description: 'Property UUID' })
  async findOne(@Param('id') id: string): Promise<PropertyResponseDto | null> {
    const property = await this.propertiesService.findOne(id);
    return property ? PropertyResponseDto.fromEntity(property) : null;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a property' })
  @ApiResponse({ status: 200, type: PropertyResponseDto })
  @ApiResponse({ status: 404, description: 'Property not found' })
  @ApiParam({ name: 'id', description: 'Property UUID' })
  async update(
    @Param('id') id: string,
    @Body() updatePropertyDto: UpdatePropertyDto,
  ): Promise<PropertyResponseDto | null> {
    const property = await this.propertiesService.update(id, updatePropertyDto);
    return property ? PropertyResponseDto.fromEntity(property) : null;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete a property' })
  @ApiResponse({ status: 200, type: PropertyResponseDto })
  @ApiResponse({ status: 404, description: 'Property not found' })
  @ApiParam({ name: 'id', description: 'Property UUID' })
  async remove(@Param('id') id: string): Promise<PropertyResponseDto | null> {
    const property = await this.propertiesService.remove(id);
    return property ? PropertyResponseDto.fromEntity(property) : null;
  }
}
