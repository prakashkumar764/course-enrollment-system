import { forwardRef, Module } from '@nestjs/common';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { CategoryModule } from 'src/category/category.module';
import { CourseRepository } from './course-repository';
import { RedisService } from 'src/redis/redis.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Course]),
    forwardRef(() => CategoryModule),
  ],
  controllers: [CourseController],
  providers: [CourseService, CourseRepository, RedisService],
  exports: [CourseService, CourseRepository],
})
export class CourseModule {}
