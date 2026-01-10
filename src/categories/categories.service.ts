import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async create(name: string, userId: string) {
    const category = this.categoryRepo.create({
      name,
      userId,
    });

    return this.categoryRepo.save(category);
  }

  async getAll(userId: string) {
    return this.categoryRepo.find({
      where: { userId },
    });
  }

  async delete(id: string, userId: string) {
    await this.categoryRepo.delete({ id, userId });
    return { message: 'Category deleted' };
  }
}
