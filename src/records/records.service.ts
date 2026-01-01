import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class RecordsService {
  constructor(private supabase: SupabaseService) {}

  async create(data: {
    categoryId: string;
    amount: number;
    type: string;
    description: string;
    date: string;
    userId: string;
  }) {
    const { data: result, error } = await this.supabase.client
      .from('records')
      .insert({
        category_id: data.categoryId,
        amount: data.amount,
        type: data.type,
        description: data.description,
        date: data.date,
        user_id: data.userId,
      })
      .select();

    if (error) throw new Error(error.message);
    return result[0];
  }

  // using sql join to get category name with records
  async getAll(userId: string) {
    const { data, error } = await this.supabase.client
      .from('records')
      .select('*, categories(name)')
      .eq('user_id', userId);

    if (error) throw new Error(error.message);
    return data;
  }

  // using sql join to get category name with single record
  async getOne(id: string, userId: string) {
    const { data, error } = await this.supabase.client
      .from('records')
      .select('*, categories(name)')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error) throw new Error(error.message);
    return data;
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
    const updateData: any = {};
    if (data.categoryId) updateData.category_id = data.categoryId;
    if (data.amount) updateData.amount = data.amount;
    if (data.type) updateData.type = data.type;
    if (data.description !== undefined)
      updateData.description = data.description;
    if (data.date) updateData.date = data.date;

    const { data: result, error } = await this.supabase.client
      .from('records')
      .update(updateData)
      .eq('id', id)
      .eq('user_id', userId)
      .select();

    if (error) throw new Error(error.message);
    return result[0];
  }

  async delete(id: string, userId: string) {
    const { error } = await this.supabase.client
      .from('records')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw new Error(error.message);
    return { message: 'Record deleted' };
  }
}
