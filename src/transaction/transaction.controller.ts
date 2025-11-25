import { Controller, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
import { TransactionService } from './transaction.service';
import { CreateEnrollmentDto } from 'src/enrollment/dto/create-enrollment.dto';
import { TxUpdateUserProfileDto } from './dto/tx-update-user-profile.dto';
import { TxCreateUserProfileDto } from './dto/tx-create-user-profile.dto.ts';
import { CreateCourseDto } from 'src/course/dto/create-course.dto';

@ApiTags('Transactions')
@Controller('transactions')
export class TransactionController {
  constructor(private readonly txService: TransactionService) {}

  // ------------------------------------------
  // 1️⃣ CREATE USER + PROFILE (Transaction)
  // ------------------------------------------
  @Post('user-profile')
  @ApiOperation({ summary: 'Create user with profile atomically' })
  @ApiBody({
    description: 'Create user with profile in a single transaction',
    type: TxCreateUserProfileDto,
    examples: {
      sample: {
        summary: 'Sample payload',
        value: {
          firstName: 'John',
          lastName: 'Smith',
          email: 'john@gmail.com',
          age: 24,
          profile: {
            address: 'New Delhi',
            dob: '1998-07-11',
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'User + Profile created successfully',
  })
  createUserProfile(@Body() dto: TxCreateUserProfileDto) {
    return this.txService.createUserWithProfile(dto);
  }

  // ------------------------------------------
  // 2️⃣ UPDATE USER + PROFILE
  // ------------------------------------------
  @Put('user-profile')
  @ApiOperation({ summary: 'Update user + profile atomically' })
  @ApiBody({
    description: 'Update user and profile in a single transaction',
    type: TxUpdateUserProfileDto,
    examples: {
      sample: {
        summary: 'Sample payload',
        value: {
          id: 1,
          firstName: 'UpdatedName',
          email: 'updated@gmail.com',
          profile: {
            address: 'Updated Address',
            dob: '1999-01-01',
          },
        },
      },
    },
  })
  updateUserProfile(@Body() dto: TxUpdateUserProfileDto) {
    return this.txService.updateUserProfile(dto);
  }

  // ------------------------------------------
  // 3️⃣ ENROLL STUDENT (Atomic -1 seat)
  // ------------------------------------------
  @Post('enroll')
  @ApiOperation({ summary: 'Enroll a student into a course atomically' })
  @ApiBody({
    type: CreateEnrollmentDto,
    examples: {
      sample: {
        summary: 'Sample payload',
        value: {
          studentId: 1,
          courseId: 5,
          amount: 3500,
          paymentStatus: 'PAID',
          transactionId: 'TXN12345',
        },
      },
    },
  })
  enrollStudent(@Body() dto: CreateEnrollmentDto) {
    return this.txService.enrollStudentTransaction(dto);
  }

  // ------------------------------------------
  // 4️⃣ CANCEL ENROLL (Atomic +1 seat)
  // ------------------------------------------
  @Delete('enroll/:id')
  @ApiOperation({ summary: 'Cancel enrollment and increase seats atomically' })
  @ApiResponse({
    status: 200,
    description: 'Enrollment cancelled successfully',
  })
  cancelEnrollment(@Param('id') id: number) {
    return this.txService.cancelEnrollment(+id);
  }

  // ------------------------------------------
  // 5️⃣ BULK COURSE INSERT
  // ------------------------------------------
  @Post('course/bulk')
  @ApiOperation({ summary: 'Bulk insert courses atomically' })
  @ApiBody({
    description: 'Bulk insert list of courses',
    type: [CreateCourseDto],
    examples: {
      sample: {
        summary: 'Sample bulk course payload',
        value: [
          {
            name: 'Node.js Masterclass',
            description: 'Backend course',
            categoryId: 2,
            fees: 3500,
          },
          {
            name: 'React Complete Guide',
            description: 'Frontend course',
            categoryId: 3,
            fees: 4000,
          },
        ],
      },
    },
  })
  bulkInsertCourses(@Body() courses: CreateCourseDto[]) {
    return this.txService.bulkInsertCourses(courses);
  }
}
