import { ApiProperty } from '@nestjs/swagger';

export class ContactResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty({ required: false })
  companyName: string | null;

  @ApiProperty({ required: false })
  email: string | null;

  @ApiProperty({ required: false })
  phone: string | null;

  @ApiProperty({ required: false })
  whatsapp: string | null;

  @ApiProperty({ required: false })
  taxId: string | null;

  @ApiProperty({ required: false, type: [String] })
  roles: string[] | null;

  @ApiProperty({ required: false })
  notes: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(contact: any): ContactResponseDto {
    return {
      id: contact.id,
      firstName: contact.firstName,
      lastName: contact.lastName,
      companyName: contact.companyName,
      email: contact.email,
      phone: contact.phone,
      whatsapp: contact.whatsapp,
      taxId: contact.taxId,
      roles: contact.roles,
      notes: contact.notes,
      createdAt: contact.createdAt,
      updatedAt: contact.updatedAt,
      deletedAt: contact.deletedAt,
    };
  }
}
