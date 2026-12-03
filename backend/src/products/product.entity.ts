import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Category } from '../categories/category.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ default: '' })
  description!: string;

  @Column()
  image!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: string;

  @ManyToOne(() => Category, { eager: true, onDelete: 'RESTRICT' })
  category!: Category;
}
