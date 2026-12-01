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
import { ListingsService } from './listings.service.js';
import { CreateListingDto } from './dto/create-listing.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { ListListingsDto } from './dto/list-listings.dto.js';
import { ListingResponseDto } from './dto/listing-response.dto.js';

@ApiTags('Listings')
@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a listing' })
  @ApiResponse({ status: 201, type: ListingResponseDto })
  async create(@Body() createDto: CreateListingDto) {
    const listing = await this.listingsService.create(createDto);
    return ListingResponseDto.fromEntity(listing);
  }

  @Get()
  @ApiOperation({ summary: 'Get all listings with pagination' })
  @ApiResponse({ status: 200, type: [ListingResponseDto] })
  async findAll(@Query() listDto: ListListingsDto) {
    const { items, meta } = await this.listingsService.findAll(listDto);
    return {
      items: items.map((l) => ListingResponseDto.fromEntity(l)),
      meta,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single listing' })
  @ApiResponse({ status: 200, type: ListingResponseDto })
  async findOne(@Param('id') id: string) {
    const listing = await this.listingsService.findOne(id);
    if (!listing) {
      return null;
    }
    return ListingResponseDto.fromEntity(listing);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a listing' })
  @ApiResponse({ status: 200, type: ListingResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateListingDto,
  ) {
    const listing = await this.listingsService.update(id, updateDto);
    if (!listing) {
      return null;
    }
    return ListingResponseDto.fromEntity(listing);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a listing (soft delete)' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id') id: string) {
    await this.listingsService.remove(id);
  }
}
