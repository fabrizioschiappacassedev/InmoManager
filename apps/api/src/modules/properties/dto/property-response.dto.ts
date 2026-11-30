import { Property } from '../../../entities/property.entity.js';
import { ApiProperty } from '@nestjs/swagger';

class AddressResponseDto {
  @ApiProperty()
  street: string | null;

  @ApiProperty()
  number: string | null;

  @ApiProperty()
  floor: string | null;

  @ApiProperty()
  unit: string | null;

  @ApiProperty()
  neighborhood: string | null;

  @ApiProperty()
  city: string | null;

  @ApiProperty()
  province: string | null;

  @ApiProperty()
  postalCode: string | null;

  @ApiProperty()
  lat: number | null;

  @ApiProperty()
  lng: number | null;
}

export class PropertyResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  code: string;

  @ApiProperty({ enum: ['apartment', 'house', 'ph', 'land', 'office', 'commercial', 'garage'] })
  type: string;

  @ApiProperty()
  branchId: string;

  @ApiProperty()
  ownerId: string | null;

  @ApiProperty({ type: AddressResponseDto })
  address: AddressResponseDto;

  @ApiProperty()
  hideExactAddress: boolean;

  @ApiProperty()
  coveredArea: number | null;

  @ApiProperty()
  totalArea: number | null;

  @ApiProperty()
  rooms: number | null;

  @ApiProperty()
  bedrooms: number | null;

  @ApiProperty()
  bathrooms: number | null;

  @ApiProperty()
  garages: number | null;

  @ApiProperty()
  ageYears: number | null;

  @ApiProperty({ type: [String] })
  amenities: string[] | null;

  @ApiProperty()
  description: string | null;

  @ApiProperty()
  internalNotes: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date | null;

  static fromEntity(property: Property): PropertyResponseDto {
    return {
      id: property.id,
      code: property.code,
      type: property.type,
      branchId: property.branchId,
      ownerId: property.ownerId,
      address: property.address as any,
      hideExactAddress: property.hideExactAddress,
      coveredArea: property.coveredArea,
      totalArea: property.totalArea,
      rooms: property.rooms,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      garages: property.garages,
      ageYears: property.ageYears,
      amenities: property.amenities,
      description: property.description,
      internalNotes: property.internalNotes,
      createdAt: property.createdAt,
      updatedAt: property.updatedAt,
      deletedAt: property.deletedAt,
    };
  }
}
