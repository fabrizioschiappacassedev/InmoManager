import { ApiProperty } from '@nestjs/swagger';

export class PlatformResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ enum: ['portal', 'social'] })
  type: string;

  @ApiProperty({ type: [String], enum: ['api', 'feed', 'manual'] })
  supportedModes: string[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(platform: any): PlatformResponseDto {
    return {
      id: platform.id,
      code: platform.code,
      name: platform.name,
      type: platform.type,
      supportedModes: platform.supportedModes,
      createdAt: platform.createdAt,
      updatedAt: platform.updatedAt,
      deletedAt: platform.deletedAt,
    };
  }
}
