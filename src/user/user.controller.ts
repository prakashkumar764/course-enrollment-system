import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBody, ApiParam } from '@nestjs/swagger';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiBody({
    type: CreateUserDto,
    description: 'User data',
    examples: {
      user1: {
        summary: 'Example user',
        value: {
          firstName: 'John',
          lastName: 'Doe',
          age: 28,
          email: 'john.doe@example.com',
          profile: {
            address: '123 Main St, New York, NY',
            dob: '1995-05-15',
          },
        },
      },
    },
  })
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({
    type: UpdateUserDto,
    examples: {
      example: {
        summary: 'Update user',
        value: {
          firstName: 'Jane',
          lastName: 'Doe',
          age: 24,
          email: 'jane.doe@example.com',
          profile: {
            address: '123 Main St, New York, NY',
            dob: '1995-05-15',
          },
        },
      },
    },
  })
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.userService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
