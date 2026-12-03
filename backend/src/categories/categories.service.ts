import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryDto } from './category.dto';
import { Category } from './category.entity';

@Injectable()
export class CategoriesService {
  constructor(@InjectRepository(Category) private readonly categories: Repository<Category>) {}

  findAll(): Promise<Category[]> {
    return this.categories.find({ order: { label: 'ASC' } });
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categories.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('Catégorie introuvable.');
    }
    return category;
  }

  async create(dto: CategoryDto): Promise<Category> {
    const existing = await this.categories.findOne({ where: { slug: dto.slug } });
    if (existing) {
      throw new ConflictException('Ce slug existe déjà.');
    }
    return this.categories.save(this.categories.create(dto));
  }

  async update(id: string, dto: CategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, dto);
    return this.categories.save(category);
  }

  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    await this.categories.remove(category);
  }
}
