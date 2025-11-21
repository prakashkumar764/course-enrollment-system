import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileRepository } from './profile.repository';
import { UserRepository } from 'src/user/user.repository';

@Injectable()
export class ProfileService {
  constructor(
    private readonly repo: ProfileRepository,
    private readonly userRepo: UserRepository,
  ) {}

  async create(dto: CreateProfileDto) {
    const user = await this.userRepo.findOne(dto.userId);

    if (!user) {
      throw new NotFoundException(`User with id ${dto.userId} not found`);
    }

    return this.repo.createProfile({
      address: dto.address,
      dob: dto.dob,
      user,
    });
  }

  findAll() {
    return this.repo.find({
      relations: ['user'],
    });
  }

  async findOne(id: number) {
    const profile = await this.repo.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException(`Profile with id ${id} not found`);
    }

    return profile;
  }

  async update(id: number, dto: UpdateProfileDto) {
    await this.findOne(id); // ensures it exists

    return this.repo.updateProfile(id, {
      address: dto.address,
      dob: dto.dob,
    });
  }

  async remove(id: number) {
    const profile = await this.findOne(id);
    return this.repo.remove(profile);
  }
}
