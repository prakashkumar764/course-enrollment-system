import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { User } from 'src/user/entities/user.entity';

export class UserResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty({ name: 'first_name' })
  @Expose({ name: 'first_name' })
  firstName: string;

  @ApiProperty({ name: 'last_name' })
  @Expose({ name: 'last_name' })
  lastName: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  age: number;

  @ApiProperty({
    example: {
      address: '123 Main St',
      dob: '1995-05-15',
    },
    nullable: true,
  })
  profile?: {
    address?: string;
    dob?: string;
  };

  static fromEntity(user: User): UserResponseDto {
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      age: user.age,
      profile: user.profile
        ? {
            address: user.profile.address,
            dob: user.profile.dob,
          }
        : undefined,
    };
  }
}
