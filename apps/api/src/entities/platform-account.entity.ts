import { Entity, Column, Index, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity.js';
import { Platform } from './platform.entity.js';
import { Branch } from './branch.entity.js';

@Entity('platform_accounts')
@Index('idx_platform_accounts_unique', ['platformId', 'branchId'], { unique: true, where: '"branchId" IS NOT NULL' })
@Index('idx_platform_accounts_shared', ['platformId'], { unique: true, where: '"branchId" IS NULL' })
export class PlatformAccount extends BaseEntity {
  @Column({ type: 'uuid' })
  platformId: string;

  @ManyToOne(() => Platform)
  @JoinColumn({ name: 'platformId' })
  platform: Platform;

  @Column({ type: 'uuid', nullable: true })
  branchId: string | null;

  @ManyToOne(() => Branch, { nullable: true })
  @JoinColumn({ name: 'branchId' })
  branch: Branch | null;

  @Column({ type: 'varchar' })
  displayName: string;

  @Column({ type: 'jsonb', nullable: true })
  credentials: Record<string, string> | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;
}
