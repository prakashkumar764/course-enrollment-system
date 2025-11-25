import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TransactionService } from './transaction.service';
import { TransactionController } from './transaction.controller';

import { User } from '../user/entities/user.entity';
import { Profile } from '../profile/entities/profile.entity';
import { Course } from '../course/entities/course.entity';
import { Enrollment } from '../enrollment/entities/enrollment.entity';
import { UserRepository } from 'src/user/user.repository';
import { ProfileRepository } from 'src/profile/profile.repository';
import { CourseRepository } from 'src/course/course-repository';
import { EnrollmentRepository } from 'src/enrollment/enrollment.repository';

@Module({
  imports: [TypeOrmModule.forFeature([User, Profile, Course, Enrollment])],
  controllers: [TransactionController],
  providers: [
    TransactionService,
    UserRepository,
    ProfileRepository,
    CourseRepository,
    EnrollmentRepository,
  ],
})
export class TransactionModule {}
