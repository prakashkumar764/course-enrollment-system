import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseRepository } from './course-repository';
import { CategoryRepository } from 'src/category/category.repository';
import { RedisService } from 'src/redis/redis.service';
import { Course } from './entities/course.entity';

@Injectable()
export class CourseService {
  constructor(
    private readonly repo: CourseRepository,
    private readonly categoryRepo: CategoryRepository,
    private redis: RedisService,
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

    const updated = await this.repo.save(course);

    // Always delete cache after database update
    await this.redis.del(this.courseKey(id));

    return updated;
  }

  async remove(id: number) {
    const course = await this.findOne(id);
    return this.repo.remove(course);
  }

  private courseKey(id: number) {
    return `course:${id}`;
  }

  async getCourse(id: number) {
    const key = this.courseKey(id);
    const cached = await this.redis.get<Course>(key);
    if (cached) return cached;

    const course = await this.repo.findOne(id);
    if (!course) throw new NotFoundException('Course not found');

    await this.redis.set(key, course, 300);
    return course;
  }

  async updateCourse(id: number, dto: UpdateCourseDto) {
    await this.repo.update(id, dto);
    await this.redis.del(this.courseKey(id));
    return this.getCourse(id);
  }
}
