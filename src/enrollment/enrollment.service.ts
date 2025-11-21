import {
  Injectable,
  NotFoundException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { EnrollmentRepository } from './enrollment.repository';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';
import { UserRepository } from 'src/user/user.repository';
import { CourseRepository } from 'src/course/course-repository';
import { Enrollment } from './entities/enrollment.entity';

@Injectable()
export class EnrollmentService {
  constructor(
    private readonly repo: EnrollmentRepository,
    @Inject(forwardRef(() => UserRepository))
    private readonly userRepo: UserRepository,
    @Inject(forwardRef(() => CourseRepository))
    private readonly courseRepo: CourseRepository,
  ) {}

  async create(dto: CreateEnrollmentDto) {
    const user = await this.userRepo.findOne(dto.studentId);
    if (!user)
      throw new NotFoundException(`User with id ${dto.studentId} not found`);

    const course = await this.courseRepo.findOne(dto.courseId);
    if (!course)
      throw new NotFoundException(`Course with id ${dto.courseId} not found`);

    return this.repo.createEnrollment({
      student: user,
      course: course,
      paymentStatus: dto.paymentStatus ?? 'pending',
      transactionId: dto.transactionId,
      amount: dto.amount,
      enrolledAt: dto.enrolledAt ? new Date(dto.enrolledAt) : undefined,
    });
  }

  findAll() {
    return this.repo.find({ relations: ['student', 'course'] });
  }

  async findOne(id: number) {
    const e = await this.repo.findOne({
      where: { id },
      relations: ['student', 'course'],
    });
    if (!e) throw new NotFoundException(`Enrollment with id ${id} not found`);
    return e;
  }

  async update(id: number, dto: UpdateEnrollmentDto) {
    const updateData: Partial<Enrollment> = {};

    // Primitive fields
    if (dto.paymentStatus !== undefined)
      updateData.paymentStatus = dto.paymentStatus;

    if (dto.transactionId !== undefined)
      updateData.transactionId = dto.transactionId;

    if (dto.amount !== undefined) updateData.amount = dto.amount;

    // Convert date string → Date
    if (dto.enrolledAt !== undefined) {
      updateData.enrolledAt = new Date(dto.enrolledAt);
    }

    // Attach relations if provided
    if (dto.studentId) {
      const student = await this.userRepo.findOne(dto.studentId);
      if (!student) throw new NotFoundException('Student not found');
      updateData.student = student;
    }

    if (dto.courseId) {
      const course = await this.courseRepo.findOne(dto.courseId);
      if (!course) throw new NotFoundException('Course not found');
      updateData.course = course;
    }
    return this.repo.updateEnrollment(id, updateData);
  }

  async remove(id: number) {
    const e = await this.findOne(id);
    return this.repo.remove(e);
  }
}
