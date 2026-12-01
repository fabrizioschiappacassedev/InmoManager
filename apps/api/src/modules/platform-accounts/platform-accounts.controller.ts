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
import { PlatformAccountsService } from './platform-accounts.service.js';
import { CreatePlatformAccountDto } from './dto/create-platform-account.dto.js';
import { UpdatePlatformAccountDto } from './dto/update-platform-account.dto.js';
import { ListPlatformAccountsDto } from './dto/list-platform-accounts.dto.js';
import { PlatformAccountResponseDto } from './dto/platform-account-response.dto.js';

@ApiTags('Platform Accounts')
@Controller('platform-accounts')
export class PlatformAccountsController {
  constructor(private readonly accountsService: PlatformAccountsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a platform account' })
  @ApiResponse({ status: 201, type: PlatformAccountResponseDto })
  async create(@Body() createDto: CreatePlatformAccountDto) {
    const account = await this.accountsService.create(createDto);
    return PlatformAccountResponseDto.fromEntity(account);
  }

  @Get()
  @ApiOperation({ summary: 'Get all platform accounts with pagination' })
  @ApiResponse({ status: 200, type: [PlatformAccountResponseDto] })
  async findAll(@Query() listDto: ListPlatformAccountsDto) {
    const { items, meta } = await this.accountsService.findAll(listDto);
    return {
      items: items.map((a) => PlatformAccountResponseDto.fromEntity(a)),
      meta,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single platform account' })
  @ApiResponse({ status: 200, type: PlatformAccountResponseDto })
  async findOne(@Param('id') id: string) {
    const account = await this.accountsService.findOne(id);
    if (!account) {
      return null;
    }
    return PlatformAccountResponseDto.fromEntity(account);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a platform account' })
  @ApiResponse({ status: 200, type: PlatformAccountResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdatePlatformAccountDto,
  ) {
    const account = await this.accountsService.update(id, updateDto);
    if (!account) {
      return null;
    }
    return PlatformAccountResponseDto.fromEntity(account);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a platform account (soft delete)' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id') id: string) {
    await this.accountsService.remove(id);
  }
}
