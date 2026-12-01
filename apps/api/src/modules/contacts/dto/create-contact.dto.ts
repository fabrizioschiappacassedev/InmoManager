import { IsString, IsOptional, IsArray, IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type ContactRole = 'owner' | 'lead' | 'tenant';

export class CreateContactDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  companyName?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  whatsapp?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  taxId?: string;

  @ApiPropertyOptional({ enum: ['owner', 'lead', 'tenant'], isArray: true })
  @IsEnum(['owner', 'lead', 'tenant'], { each: true })
  @IsArray()
  @IsOptional()
  roles?: ContactRole[];

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  notes?: string;
}
