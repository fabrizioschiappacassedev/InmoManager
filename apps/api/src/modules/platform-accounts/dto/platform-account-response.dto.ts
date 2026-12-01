import { ApiProperty } from '@nestjs/swagger';

export class PlatformAccountResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  platformId: string;

  @ApiProperty({ required: false })
  branchId: string | null;

  @ApiProperty()
  displayName: string;

  @ApiProperty({ required: false })
  credentials: Record<string, string> | null;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(account: any): PlatformAccountResponseDto {
    return {
      id: account.id,
      platformId: account.platformId,
      branchId: account.branchId,
      displayName: account.displayName,
      credentials: account.credentials,
      isActive: account.isActive,
      createdAt: account.createdAt,
      updatedAt: account.updatedAt,
      deletedAt: account.deletedAt,
    };
  }
}
