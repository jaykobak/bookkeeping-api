import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('records')
export class Record {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal')
  amount: number;

  @Column({ nullable: true })
  note: string;

  @Column()
  userId: string;

  @Column()
  categoryId: number;
}
