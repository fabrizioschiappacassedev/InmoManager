import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PlatformsService } from './platforms.service.js';
import { PlatformResponseDto } from './dto/platform-response.dto.js';

@ApiTags('Platforms')
@Controller('platforms')
export class PlatformsController {
  constructor(private readonly platformsService: PlatformsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all platforms' })
  @ApiResponse({ status: 200, type: [PlatformResponseDto] })
  async findAll() {
    const platforms = await this.platformsService.findAll();
    return platforms.map((p) => PlatformResponseDto.fromEntity(p));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single platform' })
  @ApiResponse({ status: 200, type: PlatformResponseDto })
  async findOne(@Param('id') id: string) {
    const platform = await this.platformsService.findOne(id);
    if (!platform) {
      return null;
    }
    return PlatformResponseDto.fromEntity(platform);
  }
}
