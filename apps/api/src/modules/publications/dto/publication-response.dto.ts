import { ApiProperty } from '@nestjs/swagger';

export class PublicationResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  listingId: string;

  @ApiProperty()
  platformAccountId: string;

  @ApiProperty({ enum: ['pending', 'published', 'failed', 'removed'] })
  status: string;

  @ApiProperty({ enum: ['api', 'feed', 'manual'] })
  mode: string;

  @ApiProperty({ required: false })
  externalId: string | null;

  @ApiProperty({ required: false })
  externalUrl: string | null;

  @ApiProperty({ required: false })
  lastSyncedAt: Date | null;

  @ApiProperty({ required: false })
  lastError: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(publication: any): PublicationResponseDto {
    return {
      id: publication.id,
      listingId: publication.listingId,
      platformAccountId: publication.platformAccountId,
      status: publication.status,
      mode: publication.mode,
      externalId: publication.externalId,
      externalUrl: publication.externalUrl,
      lastSyncedAt: publication.lastSyncedAt,
      lastError: publication.lastError,
      createdAt: publication.createdAt,
      updatedAt: publication.updatedAt,
      deletedAt: publication.deletedAt,
    };
  }
}
