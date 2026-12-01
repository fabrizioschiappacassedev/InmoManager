import { IsString, IsOptional, IsNumber, IsBoolean, IsArray, IsEnum, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AddressDto } from '../../../common/dto/address.dto.js';

export type PropertyType = 'apartment' | 'house' | 'ph' | 'land' | 'office' | 'commercial' | 'garage';

export class CreatePropertyDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ enum: ['apartment', 'house', 'ph', 'land', 'office', 'commercial', 'garage'] })
  @IsEnum(['apartment', 'house', 'ph', 'land', 'office', 'commercial', 'garage'])
  type: PropertyType;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  branchId: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  ownerId?: string;

  @ApiProperty({ type: AddressDto })
  @ValidateNested()
  @Type(() => AddressDto)
  address: AddressDto;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  hideExactAddress?: boolean;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  coveredArea?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  totalArea?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  rooms?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  bedrooms?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  bathrooms?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  garages?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  ageYears?: number;

  @ApiPropertyOptional({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  amenities?: string[];

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  internalNotes?: string;
}
