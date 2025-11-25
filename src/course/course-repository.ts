import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './entities/course.entity';

@Injectable()
export class CourseRepository {
  constructor(
    @InjectRepository(Course)
    private readonly repo: Repository<Course>,
  ) {}

  createCourse(data: Partial<Course>) {
    const course = this.repo.create(data);
    return this.repo.save(course);
  }

  findAll() {
    return this.repo.find({ relations: ['category'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['category'] });
  }

  save(course: Course) {
    return this.repo.save(course);
  }

  remove(course: Course) {
    return this.repo.remove(course);
  }

  async update(id: number, dto: Partial<Course>) {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }
}
