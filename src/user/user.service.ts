import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRepository } from './user.repository';
import { UserResponseDto } from './dto/responseDto/create-user-response.dto';
import { ProfileRepository } from 'src/profile/profile.repository';
import { Profile } from 'src/profile/entities/profile.entity';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly profileRepo: ProfileRepository,
  ) {}

  async create(dto: CreateUserDto): Promise<UserResponseDto> {
    let profile: Profile | undefined;

    if (dto.profile) {
      profile = await this.profileRepo.createProfile({
        address: dto.profile.address,
        dob: dto.profile.dob,
      });
    }

    const user = this.userRepo.create({
      firstName: dto.firstName,
      lastName: dto.lastName,
      age: dto.age,
      email: dto.email,
      profile, // can be Profile OR undefined
    });

    const saved = await this.userRepo.save(user);
    return UserResponseDto.fromEntity(saved);
  }

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.userRepo.findAll();
    return users.map((user) => UserResponseDto.fromEntity(user));
  }

  async findOne(id: number): Promise<UserResponseDto> {
    const user = await this.userRepo.findOne(id);
    if (!user) throw new NotFoundException('User not found');
    return UserResponseDto.fromEntity(user);
  }

  async update(id: number, dto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepo.findOne(id);
    if (!user) throw new NotFoundException('User not found');

    Object.assign(user, dto);

    if (dto.profile) {
      if (!user.profile) {
        // Create new profile
        user.profile = await this.profileRepo.createProfile(dto.profile);
      } else {
        // Update existing profile
        Object.assign(user.profile, dto.profile);
        await this.profileRepo.save(user.profile);
      }
    }

    const updated = await this.userRepo.save(user);
    return UserResponseDto.fromEntity(updated);
  }

  async remove(id: number) {
    const user = await this.userRepo.findOne(id);
    if (!user) throw new NotFoundException('User not found');
    return this.userRepo.remove(user);
  }
}
