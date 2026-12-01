import { IsString, IsEnum, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateListingDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  propertyId: string;

  @ApiProperty({ enum: ['sale', 'rent'] })
  @IsEnum(['sale', 'rent'])
  operation: 'sale' | 'rent';

  @ApiPropertyOptional({ enum: ['draft', 'active', 'paused', 'closed'] })
  @IsEnum(['draft', 'active', 'paused', 'closed'])
  @IsOptional()
  status?: 'draft' | 'active' | 'paused' | 'closed';

  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  price: number;

  @ApiPropertyOptional({ default: 'ARS' })
  @IsString()
  @IsOptional()
  currency?: string;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  expenses?: number;

  @ApiPropertyOptional({ default: 'ARS' })
  @IsString()
  @IsOptional()
  expensesCurrency?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  titleOverride?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  descriptionOverride?: string;
}
