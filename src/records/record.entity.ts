import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('records')
export class Record {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal')
  amount: number;

  @Column({ name: 'description', nullable: true })
  note: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'category_id' })
  categoryId: string;

  @Column()
  type: string;

  @Column({ nullable: true })
  date: string;
}
