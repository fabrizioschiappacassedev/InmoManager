import { IsOptional, IsEnum, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQuery } from '../../../common/pagination.js';

export type PropertyType = 'apartment' | 'house' | 'ph' | 'land' | 'office' | 'commercial' | 'garage';

export class ListPropertiesDto extends PaginationQuery {
  @ApiPropertyOptional({ enum: ['apartment', 'house', 'ph', 'land', 'office', 'commercial', 'garage'] })
  @IsEnum(['apartment', 'house', 'ph', 'land', 'office', 'commercial', 'garage'])
  @IsOptional()
  type?: PropertyType;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  branchId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  city?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  neighborhood?: string;
}
