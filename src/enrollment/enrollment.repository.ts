import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, FindOneOptions } from 'typeorm';
import { Enrollment } from './entities/enrollment.entity';

@Injectable()
export class EnrollmentRepository {
  constructor(
    @InjectRepository(Enrollment)
    private readonly repo: Repository<Enrollment>,
  ) {}

  async createEnrollment(data: Partial<Enrollment>): Promise<Enrollment> {
    const e = this.repo.create(data);
    return this.repo.save(e);
  }

  find(options?: FindManyOptions<Enrollment>) {
    return this.repo.find(options);
  }

  findOne(options: FindOneOptions<Enrollment>) {
    return this.repo.findOne(options);
  }

  async updateEnrollment(
    id: number,
    data: Partial<Enrollment>,
  ): Promise<Enrollment> {
    const enrollment = await this.repo.findOne({ where: { id } });

    if (!enrollment) {
      throw new NotFoundException(`Enrollment with id ${id} not found`);
    }

    // Update simple fields first
    if (data.enrolledAt !== undefined) {
      enrollment.enrolledAt = data.enrolledAt;
    }
    if (data.paymentStatus !== undefined) {
      enrollment.paymentStatus = data.paymentStatus;
    }

    // Update relation: User (student)
    if (data.student) {
      enrollment.student = data.student; // You already attach user object in service
    }

    // Update relation: Course
    if (data.course) {
      enrollment.course = data.course;
    }

    return this.repo.save(enrollment);
  }

  // async updateEnrollment(
  //   id: number,
  //   data: Partial<Enrollment>,
  // ): Promise<Enrollment> {
  //   const e = await this.repo.findOne({ where: { id } });
  //   if (!e) throw new NotFoundException(`Enrollment with id ${id} not found`);
  //   Object.assign(e, data);
  //   return this.repo.save(e);
  // }

  async remove(enrollment: Enrollment) {
    return this.repo.remove(enrollment);
  }
}
