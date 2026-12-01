import { IsOptional, IsEnum, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQuery } from '../../../common/pagination.js';

export class ListPublicationsDto extends PaginationQuery {
  @ApiPropertyOptional({ enum: ['pending', 'published', 'failed', 'removed'] })
  @IsEnum(['pending', 'published', 'failed', 'removed'])
  @IsOptional()
  status?: 'pending' | 'published' | 'failed' | 'removed';

  @ApiPropertyOptional({ enum: ['api', 'feed', 'manual'] })
  @IsEnum(['api', 'feed', 'manual'])
  @IsOptional()
  mode?: 'api' | 'feed' | 'manual';

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  listingId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  platformAccountId?: string;
}
