import { ApiProperty } from '@nestjs/swagger';

export class CreateEnrollmentDto {
  @ApiProperty()
  studentId: number;

  @ApiProperty()
  courseId: number;

  @ApiProperty({ nullable: true })
  paymentStatus?: string;

  @ApiProperty({ nullable: true })
  transactionId?: string;

  @ApiProperty({ nullable: true })
  amount?: number;

  @ApiProperty({ nullable: true })
  enrolledAt?: string;
}
