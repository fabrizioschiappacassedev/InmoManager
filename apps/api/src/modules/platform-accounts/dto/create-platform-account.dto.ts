import { IsString, IsBoolean, IsOptional, IsNotEmpty, IsObject, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePlatformAccountDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  platformId: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  branchId?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  displayName: string;

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  credentials?: Record<string, string>;

  @ApiPropertyOptional({ default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
