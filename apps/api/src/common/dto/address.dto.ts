import { IsString, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddressDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  street?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  number?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  floor?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  unit?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  neighborhood?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  city?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  province?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  postalCode?: string;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  lat?: number;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  lng?: number;
}
