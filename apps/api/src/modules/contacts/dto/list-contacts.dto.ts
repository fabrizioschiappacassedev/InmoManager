import { IsOptional, IsString, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQuery } from '../../../common/pagination.js';

export type ContactRole = 'owner' | 'lead' | 'tenant';

export class ListContactsDto extends PaginationQuery {
  @ApiPropertyOptional({ enum: ['owner', 'lead', 'tenant'] })
  @IsEnum(['owner', 'lead', 'tenant'])
  @IsOptional()
  role?: ContactRole;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  search?: string;
}
