import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Profile } from './entities/profile.entity';

@Injectable()
export class ProfileRepository {
  constructor(
    @InjectRepository(Profile)
    private readonly repo: Repository<Profile>,
  ) {}

  async createProfile(data: Partial<Profile>): Promise<Profile> {
    const profile = this.repo.create(data);
    return this.repo.save(profile);
  }

  find(options?: any) {
    return this.repo.find(options);
  }

  findOne(options: {
    where: FindOptionsWhere<Profile> | FindOptionsWhere<Profile>[];
    relations?: string[];
  }) {
    return this.repo.findOne(options);
  }

  async updateProfile(id: number, data: Partial<Profile>): Promise<Profile> {
    const profile = await this.repo.findOne({ where: { id } });

    if (!profile) {
      throw new NotFoundException(`Profile with id ${id} not found`);
    }

    Object.assign(profile, data);
    return this.repo.save(profile);
  }

  save(profile: Profile) {
    return this.repo.save(profile);
  }

  async remove(profile: Profile) {
    return this.repo.remove(profile);
  }
}
