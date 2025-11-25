import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { User } from '../user/entities/user.entity';
import { Profile } from '../profile/entities/profile.entity';
import { Course } from '../course/entities/course.entity';
import { Enrollment } from '../enrollment/entities/enrollment.entity';

import { TxUpdateUserProfileDto } from './dto/tx-update-user-profile.dto';
import { CreateEnrollmentDto } from 'src/enrollment/dto/create-enrollment.dto';
import { TxCreateUserProfileDto } from './dto/tx-create-user-profile.dto.ts';

@Injectable()
export class TransactionService {
  constructor(private readonly dataSource: DataSource) {}

  /**
   * CREATE USER + PROFILE (Atomic)
   */
  async createUserWithProfile(dto: TxCreateUserProfileDto) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      // 1. Map into plain object
      const userData = {
        firstName: dto.firstName,
        lastName: dto.lastName,
        age: dto.age,
        email: dto.email,
      };

      // 2. Create user entity
      const user = qr.manager.create(User, userData);
      await qr.manager.save(user);

      // 3. Map profile
      const profileData = {
        address: dto.profile?.address,
        dob: dto.profile?.dob,
        user: user,
      };

      const profile = qr.manager.create(Profile, profileData);
      await qr.manager.save(profile);

      await qr.commitTransaction();

      return { user, profile };
    } catch (err) {
      await qr.rollbackTransaction();
      throw err;
    } finally {
      await qr.release();
    }
  }

  /**
   * UPDATE USER + PROFILE (Atomic)
   */
  async updateUserProfile(dto: TxUpdateUserProfileDto) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      if (!dto.id) throw new BadRequestException('ID is required');

      const user = await qr.manager.findOne(User, { where: { id: dto.id } });
      if (!user) throw new NotFoundException('User not found');

      user.firstName = dto.firstName ?? user.firstName;
      user.lastName = dto.lastName ?? user.lastName;
      user.email = dto.email ?? user.email;
      user.age = dto.age ?? user.age;
      await qr.manager.save(user);

      const profile = await qr.manager.findOne(Profile, {
        where: { user: { id: user.id } },
      });

      if (profile) {
        profile.address = dto.profile?.address ?? profile.address;
        profile.dob = dto.profile?.dob ?? profile.dob;
        await qr.manager.save(profile);
      }

      await qr.commitTransaction();
      return { user, profile };
    } catch (err) {
      await qr.rollbackTransaction();
      throw err;
    } finally {
      await qr.release();
    }
  }

  /**
   * STUDENT ENROLLMENT (Atomic + QueryBuilder)
   */
  async enrollStudentTransaction(dto: CreateEnrollmentDto) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      // Fetch user
      const student = await qr.manager.findOne(User, {
        where: { id: dto.studentId },
      });
      if (!student) throw new NotFoundException('Student not found');

      // Fetch course
      const course = await qr.manager.findOne(Course, {
        where: { id: dto.courseId },
      });
      if (!course) throw new NotFoundException('Course not found');

      // Create enrollment using Query Builder
      const result = await qr.manager
        .createQueryBuilder()
        .insert()
        .into(Enrollment)
        .values({
          student,
          course,
          transactionId: dto.transactionId,
          paymentStatus: dto.paymentStatus,
          amount: dto.amount,
        })
        .returning('*')
        .execute();

      await qr.commitTransaction();

      // Return the created enrollment safely
      return result.generatedMaps[0] as Enrollment;
    } catch (err) {
      await qr.rollbackTransaction();
      throw err;
    } finally {
      await qr.release();
    }
  }

  /**
   * CANCEL ENROLLMENT (Atomic + QueryBuilder)
   */
  async cancelEnrollment(id: number) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      const enrollment = await qr.manager.findOne(Enrollment, {
        where: { id },
        relations: ['course'],
      });

      if (!enrollment) throw new NotFoundException('Enrollment not found');

      const courseId = enrollment.course.id;

      // Delete enrollment
      await qr.manager
        .createQueryBuilder()
        .delete()
        .from(Enrollment)
        .where('id = :id', { id })
        .execute();

      // Increase seats
      await qr.manager
        .createQueryBuilder()
        .update(Course)
        .set({ availableSeats: () => 'available_seats + 1' })
        .where('id = :id', { id: courseId })
        .execute();

      await qr.commitTransaction();
      return { message: 'Enrollment cancelled successfully' };
    } catch (err) {
      await qr.rollbackTransaction();
      throw err;
    } finally {
      await qr.release();
    }
  }

  /**
   * BULK INSERT COURSES (Atomic + QueryBuilder)
   */
  async bulkInsertCourses(courses: any[]) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      await qr.manager
        .createQueryBuilder()
        .insert()
        .into(Course)
        .values(courses)
        .execute();

      await qr.commitTransaction();
      return { message: 'Bulk insert successful' };
    } catch (err) {
      await qr.rollbackTransaction();
      throw err;
    } finally {
      await qr.release();
    }
  }
}
