import { ApiProperty } from '@nestjs/swagger';
import type { UserRole } from '../../../entities/user.entity.js';

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ enum: ['admin', 'agent'] })
  role: UserRole;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty({ type: [String] })
  branchIds: string[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ required: false })
  deletedAt: Date | null;

  static fromEntity(user: any): UserResponseDto {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      isActive: user.isActive,
      branchIds: user.branches?.map((b: any) => b.id) || [],
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt,
    };
  }
}
