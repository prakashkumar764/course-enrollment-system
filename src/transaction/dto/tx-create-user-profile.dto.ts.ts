import { ApiProperty } from '@nestjs/swagger';

export class TxCreateUserProfileDto {
  @ApiProperty()
  firstName: string;
  @ApiProperty()
  lastName: string;
  @ApiProperty()
  age: number;
  @ApiProperty()
  email: string;
  @ApiProperty({
    example: {
      address: '123 Main St',
      dob: '1995-05-15',
    },
    nullable: true,
    required: false,
  })
  profile?: { address?: string; dob?: string };
}
