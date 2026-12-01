import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from './base.entity.js';
import { Address } from './address.entity.js';

@Entity('branches')
@Index('idx_branches_isMain', ['isMain'], { unique: true, where: '"isMain" = true' })
export class Branch extends BaseEntity {
  @Column({ unique: true, type: 'varchar' })
  code: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column(() => Address)
  address: Address;

  @Column({ type: 'varchar', nullable: true })
  phone: string | null;

  @Column({ type: 'varchar', nullable: true })
  email: string | null;

  @Column({ type: 'varchar', nullable: true })
  whatsapp: string | null;

  @Column({ type: 'jsonb', nullable: true })
  openingHours: Record<string, unknown> | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'boolean', default: false })
  isMain: boolean;

  @Column({ type: 'int', default: 0 })
  propertySeq: number;
}
