import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseRepository } from './course-repository';
import { CategoryRepository } from 'src/category/category.repository';

@Injectable()
export class CourseService {
  constructor(
    private readonly repo: CourseRepository,
    private readonly categoryRepo: CategoryRepository,
  ) {}

  async create(dto: CreateCourseDto) {
    const category = await this.categoryRepo.findOne(dto.categoryId);
    if (!category) throw new NotFoundException('Category not found');

    return this.repo.createCourse({
      name: dto.name,
      description: dto.description,
      fees: dto.fees,
      category,
    });
  }

  findAll() {
    return this.repo.findAll();
  }

  async findOne(id: number) {
    const course = await this.repo.findOne(id);
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async update(id: number, dto: UpdateCourseDto) {
    const course = await this.findOne(id);

    if (dto.categoryId) {
      const cat = await this.categoryRepo.findOne(dto.categoryId);
      if (!cat) throw new NotFoundException('Category not found');
      course.category = cat;
    }

    Object.assign(course, dto);

    return this.repo.save(course);
  }

  async remove(id: number) {
    const course = await this.findOne(id);
    return this.repo.remove(course);
  }
}
