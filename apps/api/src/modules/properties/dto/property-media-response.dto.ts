import { ApiProperty } from '@nestjs/swagger';

export class PropertyMediaResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  propertyId: string;

  @ApiProperty()
  storageKey: string;

  @ApiProperty()
  type: string;

  @ApiProperty({ required: false })
  mimeType: string | null;

  @ApiProperty({ required: false })
  sizeBytes: number | null;

  @ApiProperty()
  sortOrder: number;

  @ApiProperty()
  isCover: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(media: any): PropertyMediaResponseDto {
    return {
      id: media.id,
      propertyId: media.propertyId,
      storageKey: media.storageKey,
      type: media.type,
      mimeType: media.mimeType,
      sizeBytes: media.sizeBytes,
      sortOrder: media.sortOrder,
      isCover: media.isCover,
      createdAt: media.createdAt,
      updatedAt: media.updatedAt,
      deletedAt: media.deletedAt,
    };
  }
}
