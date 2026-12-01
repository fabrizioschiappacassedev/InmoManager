import { Controller, Get, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AgencySettingsService } from './agency-settings.service.js';
import { UpdateAgencySettingsDto } from './dto/update-agency-settings.dto.js';
import { AgencySettingsResponseDto } from './dto/agency-settings-response.dto.js';

@ApiTags('Agency Settings')
@Controller('agency-settings')
export class AgencySettingsController {
  constructor(private readonly settingsService: AgencySettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get agency settings' })
  @ApiResponse({ status: 200, type: AgencySettingsResponseDto })
  async get() {
    const settings = await this.settingsService.get();
    if (!settings) {
      return null;
    }
    return AgencySettingsResponseDto.fromEntity(settings);
  }

  @Patch()
  @ApiOperation({ summary: 'Update agency settings' })
  @ApiResponse({ status: 200, type: AgencySettingsResponseDto })
  async update(@Body() updateDto: UpdateAgencySettingsDto) {
    const settings = await this.settingsService.update(updateDto);
    if (!settings) {
      return null;
    }
    return AgencySettingsResponseDto.fromEntity(settings);
  }
}
