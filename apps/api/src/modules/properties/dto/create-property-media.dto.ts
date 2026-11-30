import { IsString, IsNumber, IsBoolean, IsEnum, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export type MediaType = 'photo' | 'video' | 'floorplan';

export class CreatePropertyMediaDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  propertyId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  storageKey: string;

  @ApiProperty({ enum: ['photo', 'video', 'floorplan'] })
  @IsEnum(['photo', 'video', 'floorplan'])
  type: MediaType;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  mimeType?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  sizeBytes?: number;

  @ApiProperty({ required: false, default: 0 })
  @IsNumber()
  @IsOptional()
  sortOrder?: number;

  @ApiProperty({ required: false, default: false })
  @IsBoolean()
  @IsOptional()
  isCover?: boolean;
}
