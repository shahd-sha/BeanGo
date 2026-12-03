import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { ProductDto } from './product.dto';
import { Product } from './product.entity';

export interface ProductView {
  id: string;
  name: string;
  description: string;
  image: string;
  prix: number;
  category: string;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly products: Repository<Product>,
    @InjectRepository(Category) private readonly categories: Repository<Category>,
  ) {}

  async findAll(collection?: string): Promise<ProductView[]> {
    const rows = await this.products.find({
      where: collection ? { category: { slug: collection } } : {},
      order: { name: 'ASC' },
    });
    return rows.map((row) => this.toView(row));
  }

  async findOne(id: string): Promise<ProductView> {
    const product = await this.products.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Produit introuvable.');
    }
    return this.toView(product);
  }

  async create(dto: ProductDto): Promise<ProductView> {
    const category = await this.categoryBySlug(dto.category);
    const saved = await this.products.save(
      this.products.create({
        name: dto.name,
        description: dto.description,
        image: dto.image,
        price: dto.prix.toFixed(2),
        category,
      }),
    );
    return this.toView(saved);
  }

  async update(id: string, dto: ProductDto): Promise<ProductView> {
    const product = await this.products.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Produit introuvable.');
    }
    product.name = dto.name;
    product.description = dto.description;
    product.image = dto.image;
    product.price = dto.prix.toFixed(2);
    product.category = await this.categoryBySlug(dto.category);
    return this.toView(await this.products.save(product));
  }

  async remove(id: string): Promise<void> {
    const product = await this.products.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Produit introuvable.');
    }
    await this.products.remove(product);
  }

  private async categoryBySlug(slug: string): Promise<Category> {
    const category = await this.categories.findOne({ where: { slug } });
    if (!category) {
      throw new NotFoundException(`Catégorie « ${slug} » introuvable.`);
    }
    return category;
  }

  private toView(product: Product): ProductView {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      image: product.image,
      prix: Number(product.price),
      category: product.category.slug,
    };
  }
}
