import { Entity, Column } from 'typeorm';
import { BaseEntity } from './base.entity.js';

export type ContactRole = 'owner' | 'lead' | 'tenant';

@Entity('contacts')
export class Contact extends BaseEntity {
  @Column({ type: 'varchar' })
  firstName: string;

  @Column({ type: 'varchar' })
  lastName: string;

  @Column({ type: 'varchar', nullable: true })
  companyName: string | null;

  @Column({ type: 'varchar', nullable: true })
  email: string | null;

  @Column({ type: 'varchar', nullable: true })
  phone: string | null;

  @Column({ type: 'varchar', nullable: true })
  whatsapp: string | null;

  @Column({ type: 'varchar', nullable: true })
  taxId: string | null;

  @Column({ type: 'simple-array', nullable: true })
  roles: ContactRole[] | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;
}
