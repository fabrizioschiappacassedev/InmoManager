import { IsString, IsEnum, IsOptional, IsNotEmpty, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePublicationDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  listingId: string;

  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  platformAccountId: string;

  @ApiPropertyOptional({ enum: ['pending', 'published', 'failed', 'removed'] })
  @IsEnum(['pending', 'published', 'failed', 'removed'])
  @IsOptional()
  status?: 'pending' | 'published' | 'failed' | 'removed';

  @ApiPropertyOptional({ enum: ['api', 'feed', 'manual'], default: 'manual' })
  @IsEnum(['api', 'feed', 'manual'])
  @IsOptional()
  mode?: 'api' | 'feed' | 'manual';

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  externalId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  externalUrl?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  lastError?: string;
}
