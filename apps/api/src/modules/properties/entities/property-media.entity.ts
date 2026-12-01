import { Entity, Column, Index, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../entities/base.entity.js';
import { Property } from '../../../entities/property.entity.js';

export type MediaType = 'photo' | 'video' | 'floorplan';

@Entity('property_media')
@Index('idx_property_media_isCover', ['propertyId', 'isCover'], { unique: true, where: '"isCover" = true' })
export class PropertyMedia extends BaseEntity {
  @Index('idx_property_media_propertyId')
  @Column({ name: 'propertyId', type: 'uuid' })
  propertyId: string;

  @ManyToOne(() => Property)
  @JoinColumn({ name: 'propertyId' })
  property: Property;

  @Column({ type: 'varchar' })
  storageKey: string;

  @Column({ type: 'varchar' })
  type: MediaType;

  @Column({ type: 'varchar', nullable: true })
  mimeType: string | null;

  @Column({ type: 'int', nullable: true })
  sizeBytes: number | null;

  @Column({ type: 'int', default: 0 })
  sortOrder: number;

  @Column({ type: 'boolean', default: false })
  isCover: boolean;
}
