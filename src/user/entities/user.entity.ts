import { Enrollment } from 'src/enrollment/entities/enrollment.entity';
import { Profile } from 'src/profile/entities/profile.entity';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  age: number;

  @OneToOne(() => Profile, (p) => p.user, { cascade: true })
  profile: Profile;

  @OneToMany(() => Enrollment, (enroll) => enroll.student)
  enrollments: Enrollment[];
}
