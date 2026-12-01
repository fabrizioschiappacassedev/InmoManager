import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from './base.entity.js';
import { Address } from './address.entity.js';

export type PropertyType = 'apartment' | 'house' | 'ph' | 'land' | 'office' | 'commercial' | 'garage';

@Entity('properties')
@Index('idx_properties_city_neighborhood', ['address.city', 'address.neighborhood'])
export class Property extends BaseEntity {
  @Column({ unique: true, type: 'varchar' })
  code: string;

  @Index('idx_properties_type')
  @Column({ type: 'varchar' })
  type: PropertyType;

  @Index('idx_properties_branchId')
  @Column({ name: 'branchId', type: 'varchar' })
  branchId: string;

  @Column({ name: 'ownerId', type: 'uuid', nullable: true })
  ownerId: string | null;

  @Column(() => Address)
  address: Address;

  @Column({ default: false, type: 'boolean' })
  hideExactAddress: boolean;

  @Column({ type: 'int', nullable: true })
  coveredArea: number | null;

  @Column({ type: 'int', nullable: true })
  totalArea: number | null;

  @Column({ type: 'int', nullable: true })
  rooms: number | null;

  @Column({ type: 'int', nullable: true })
  bedrooms: number | null;

  @Column({ type: 'int', nullable: true })
  bathrooms: number | null;

  @Column({ type: 'int', nullable: true })
  garages: number | null;

  @Column({ type: 'int', nullable: true })
  ageYears: number | null;

  @Column({ type: 'simple-array', nullable: true })
  amenities: string[] | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'text', nullable: true })
  internalNotes: string | null;
}
