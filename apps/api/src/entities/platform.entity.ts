import { Entity, Column, Unique } from 'typeorm';
import { BaseEntity } from './base.entity.js';

export type PlatformType = 'portal' | 'social';
export type SupportedMode = 'api' | 'feed' | 'manual';

@Entity('platforms')
@Unique(['code'])
export class Platform extends BaseEntity {
  @Column({ type: 'varchar' })
  code: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  type: PlatformType;

  @Column({ type: 'simple-array' })
  supportedModes: SupportedMode[];
}
