import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoryRepository {
  constructor(
    @InjectRepository(Category)
    private readonly repo: Repository<Category>,
  ) {}

  createCategory(data: Partial<Category>) {
    const category = this.repo.create(data);
    return this.repo.save(category);
  }

  findAll() {
    return this.repo.find({ relations: ['courses'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['courses'] });
  }

  save(category: Category) {
    return this.repo.save(category);
  }

  remove(category: Category) {
    return this.repo.remove(category);
  }
}
