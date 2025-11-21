import { ApiProperty } from '@nestjs/swagger';

export class CreateProfileDto {
  @ApiProperty({ nullable: true })
  address?: string;

  @ApiProperty({ nullable: true })
  dob?: string;

  @ApiProperty()
  userId: number;
}
