import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class CategoriesService {
  constructor(private supabase: SupabaseService) {}

  async create(name: string, userId: string) {
    const { data, error } = await this.supabase.client
      .from('categories')
      .insert({ name, user_id: userId })
      .select();

    if (error) throw new Error(error.message);
    return data[0];
  }

  async getAll(userId: string) {
    const { data, error } = await this.supabase.client
      .from('categories')
      .select('*')
      .eq('user_id', userId);

    if (error) throw new Error(error.message);
    return data;
  }

  async delete(id: string, userId: string) {
    const { error } = await this.supabase.client
      .from('categories')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw new Error(error.message);
    return { message: 'Category deleted' };
  }
}
