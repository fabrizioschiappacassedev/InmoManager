import { Entity, Column, Unique, Check } from 'typeorm';
import { BaseEntity } from './base.entity.js';

@Entity('agency_settings')
@Unique(['singleton'])
@Check('singleton_check', 'singleton = true')
export class AgencySettings extends BaseEntity {
  @Column({ type: 'boolean', default: true })
  singleton: boolean;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  legalName: string | null;

  @Column({ type: 'varchar', nullable: true })
  taxId: string | null;

  @Column({ type: 'varchar', nullable: true })
  logoKey: string | null;

  @Column({ type: 'varchar', nullable: true })
  logoDarkKey: string | null;

  @Column({ type: 'varchar', nullable: true })
  faviconKey: string | null;

  @Column({ type: 'varchar', nullable: true })
  primaryColor: string | null;

  @Column({ type: 'varchar', nullable: true })
  secondaryColor: string | null;

  @Column({ type: 'varchar', nullable: true })
  accentColor: string | null;

  @Column({ type: 'varchar', nullable: true })
  email: string | null;

  @Column({ type: 'varchar', nullable: true })
  phone: string | null;

  @Column({ type: 'varchar', nullable: true })
  whatsapp: string | null;

  @Column({ type: 'varchar', nullable: true })
  website: string | null;

  @Column({ type: 'jsonb', nullable: true })
  socials: Record<string, string> | null;

  @Column({ type: 'varchar', default: 'ARS' })
  defaultCurrency: string;

  @Column({ type: 'varchar', default: 'America/Argentina/Buenos_Aires' })
  timezone: string;

  @Column({ type: 'text', nullable: true })
  listingFooter: string | null;
}
