import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  create(data: Partial<User>) {
    return this.repo.create(data);
  }

  save(user: User) {
    return this.repo.save(user);
  }

  findAll() {
    return this.repo.find({ relations: ['profile'] });
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['profile'],
    });
  }

  remove(user: User) {
    return this.repo.remove(user);
  }
}
