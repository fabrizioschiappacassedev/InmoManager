import { Entity, Column, Index, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity.js';
import { Property } from './property.entity.js';
import { bigintToNumber } from '../entities/transformers/bigint-to-number.transformer.js';

export type Operation = 'sale' | 'rent';
export type ListingStatus = 'draft' | 'active' | 'paused' | 'closed';
export type ClosedReason = 'sold' | 'rented' | 'withdrawn';

@Entity('listings')
@Index('idx_listings_status_operation', ['status', 'operation'])
@Index('idx_listings_price', ['price'])
@Index('idx_listings_unique_open', ['propertyId', 'operation'], { unique: true, where: '"status" IN (\'draft\', \'active\', \'paused\') AND "deletedAt" IS NULL' })
export class Listing extends BaseEntity {
  @Column({ type: 'uuid' })
  propertyId: string;

  @ManyToOne(() => Property)
  @JoinColumn({ name: 'propertyId' })
  property: Property;

  @Column({ type: 'varchar' })
  operation: Operation;

  @Column({ type: 'varchar', default: 'draft' })
  status: ListingStatus;

  @Column({ type: 'bigint', transformer: bigintToNumber })
  price: number;

  @Column({ type: 'varchar', default: 'ARS' })
  currency: string;

  @Column({ type: 'bigint', nullable: true, transformer: bigintToNumber })
  expenses: number | null;

  @Column({ type: 'varchar', default: 'ARS' })
  expensesCurrency: string;

  @Column({ type: 'varchar', nullable: true })
  titleOverride: string | null;

  @Column({ type: 'text', nullable: true })
  descriptionOverride: string | null;

  @Column({ type: 'varchar', nullable: true })
  closedReason: ClosedReason | null;

  @Column({ type: 'timestamp', nullable: true })
  closedAt: Date | null;
}
