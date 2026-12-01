import { Entity, Column, Index, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity.js';
import { Listing } from './listing.entity.js';
import { PlatformAccount } from './platform-account.entity.js';

export type PublicationStatus = 'pending' | 'published' | 'failed' | 'removed';
export type PublicationMode = 'api' | 'feed' | 'manual';

@Entity('publications')
@Index('idx_publications_listingId', ['listingId'])
@Index('idx_publications_platformAccountId', ['platformAccountId'])
@Index('idx_publications_unique', ['listingId', 'platformAccountId'], { unique: true })
export class Publication extends BaseEntity {
  @Column({ type: 'uuid' })
  listingId: string;

  @ManyToOne(() => Listing)
  @JoinColumn({ name: 'listingId' })
  listing: Listing;

  @Column({ type: 'uuid' })
  platformAccountId: string;

  @ManyToOne(() => PlatformAccount)
  @JoinColumn({ name: 'platformAccountId' })
  platformAccount: PlatformAccount;

  @Column({ type: 'varchar', default: 'pending' })
  status: PublicationStatus;

  @Column({ type: 'varchar', default: 'manual' })
  mode: PublicationMode;

  @Column({ type: 'varchar', nullable: true })
  externalId: string | null;

  @Column({ type: 'varchar', nullable: true })
  externalUrl: string | null;

  @Column({ type: 'timestamp', nullable: true })
  lastSyncedAt: Date | null;

  @Column({ type: 'text', nullable: true })
  lastError: string | null;
}
