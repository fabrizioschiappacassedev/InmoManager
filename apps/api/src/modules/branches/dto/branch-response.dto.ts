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

export class BranchResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ type: AddressResponseDto })
  address: AddressResponseDto;

  @ApiProperty({ required: false })
  phone: string | null;

  @ApiProperty({ required: false })
  email: string | null;

  @ApiProperty({ required: false })
  whatsapp: string | null;

  @ApiProperty({ required: false })
  openingHours: Record<string, unknown> | null;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  isMain: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(branch: any): BranchResponseDto {
    return {
      id: branch.id,
      code: branch.code,
      name: branch.name,
      address: branch.address as any,
      phone: branch.phone,
      email: branch.email,
      whatsapp: branch.whatsapp,
      openingHours: branch.openingHours,
      isActive: branch.isActive,
      isMain: branch.isMain,
      createdAt: branch.createdAt,
      updatedAt: branch.updatedAt,
      deletedAt: branch.deletedAt,
    };
  }
}
