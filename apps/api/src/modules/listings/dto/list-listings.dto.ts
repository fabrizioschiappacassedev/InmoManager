import { IsOptional, IsEnum, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQuery } from '../../../common/pagination.js';

export class ListListingsDto extends PaginationQuery {
  @ApiPropertyOptional({ enum: ['sale', 'rent'] })
  @IsEnum(['sale', 'rent'])
  @IsOptional()
  operation?: 'sale' | 'rent';

  @ApiPropertyOptional({ enum: ['draft', 'active', 'paused', 'closed'] })
  @IsEnum(['draft', 'active', 'paused', 'closed'])
  @IsOptional()
  status?: 'draft' | 'active' | 'paused' | 'closed';

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  propertyId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  currency?: string;
}
