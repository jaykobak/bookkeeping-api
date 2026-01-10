import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Record } from '../records/record.entity';

@Injectable()
export class RecordsService {
  constructor(
    @InjectRepository(Record)
    private readonly recordRepo: Repository<Record>,
  ) {}

  async create(data: {
    categoryId: string;
    amount: number;
    type: string;
    description: string;
    date: string;
    userId: string;
  }) {
    const record = this.recordRepo.create({
      categoryId: data.categoryId,
      amount: data.amount,
      note: data.description,
      type: data.type,
      date: data.date,
      userId: data.userId,
    });
    return this.recordRepo.save(record);
  }

  async getAll(userId: string) {
    return this.recordRepo.find({
      where: { userId },
    });
  }

  async getOne(id: string, userId: string) {
    return this.recordRepo.findOne({
      where: { id, userId },
    });
  }

  async update(
    id: string,
    userId: string,
    data: {
      categoryId?: string;
      amount?: number;
      type?: string;
      description?: string;
      date?: string;
    },
  ) {
    const updateData: Partial<Record> = {};
    if (data.categoryId) updateData.categoryId = data.categoryId;
    if (data.amount) updateData.amount = data.amount;
    if (data.description !== undefined) updateData.note = data.description;

    await this.recordRepo.update({ id, userId }, updateData);
    return this.recordRepo.findOne({ where: { id, userId } });
  }

  async delete(id: string, userId: string) {
    await this.recordRepo.delete({ id, userId });
    return { message: 'Record deleted' };
  }
}
