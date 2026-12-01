import { IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQuery } from '../../../common/pagination.js';

export class ListPlatformAccountsDto extends PaginationQuery {
  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  platformId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  branchId?: string;
}
