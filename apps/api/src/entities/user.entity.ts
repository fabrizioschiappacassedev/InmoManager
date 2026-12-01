import { Entity, Column, Unique, ManyToMany, JoinTable } from 'typeorm';
import { BaseEntity } from './base.entity.js';
import { Branch } from './branch.entity.js';

export type UserRole = 'admin' | 'agent';

@Entity('users')
@Unique(['email'])
export class User extends BaseEntity {
  @Column({ type: 'varchar' })
  email: string;

  @Column({ type: 'varchar' })
  passwordHash: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', default: 'agent' })
  role: UserRole;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @ManyToMany(() => Branch)
  @JoinTable({ name: 'user_branches' })
  branches: Branch[];
}
