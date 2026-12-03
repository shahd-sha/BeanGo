import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type UserRole = 'customer' | 'admin';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  fullName!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ default: '' })
  phone!: string;

  @Column()
  passwordHash!: string;

  @Column({ default: 'customer' })
  role!: UserRole;
}
