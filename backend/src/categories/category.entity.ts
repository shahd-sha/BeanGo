import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type CatalogKind = 'drinks' | 'bakeries' | 'ice-cream';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  slug!: string;

  @Column()
  label!: string;

  @Column()
  kind!: CatalogKind;
}
