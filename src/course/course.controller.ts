import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new course' })
  @ApiBody({
    description: 'Course creation payload',
    type: CreateCourseDto,
    examples: {
      default: {
        summary: 'Sample Create Course Payload',
        value: {
          name: 'Node.js Masterclass',
          description: 'Backend API development using Node.js',
          categoryId: 2,
          fees: 3500,
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Course created successfully' })
  create(@Body() createCourseDto: CreateCourseDto) {
    return this.courseService.create(createCourseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all courses' })
  @ApiResponse({
    status: 200,
    description: 'List of all courses',
  })
  findAll() {
    return this.courseService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get course by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Course fetched successfully',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  findOne(@Param('id') id: string) {
    return this.courseService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update course by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    description: 'Course update payload',
    type: UpdateCourseDto,
    examples: {
      default: {
        summary: 'Sample Update Payload',
        value: {
          name: 'Updated Course Name',
          description: 'Updated course description',
          fees: 4000,
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Course updated successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.courseService.update(+id, updateCourseDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete course by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Course deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  remove(@Param('id') id: string) {
    return this.courseService.remove(+id);
  }

  @Get(':id/cached')
  @ApiOperation({ summary: 'Get course by ID (cached)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Course fetched successfully (cached)',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  getCourseCached(@Param('id') id: string) {
    return this.courseService.getCourse(+id);
  }

  @Patch(':id/cache-only')
  @ApiOperation({ summary: 'Update course and return cached value' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    description: 'Course update payload',
    type: UpdateCourseDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Course updated and cached value returned',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  updateCourseWithCache(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
    return this.courseService.updateCourse(+id, dto);
  }
}
