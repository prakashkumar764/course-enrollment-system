import { Category } from 'src/category/entities/category.entity';
import { Enrollment } from 'src/enrollment/entities/enrollment.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'courses' })
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int', default: 0 })
  fees: number;

  @ManyToOne(() => Category, (cat) => cat.courses, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => Enrollment, (enroll) => enroll.course)
  enrollments: Enrollment[];
}
