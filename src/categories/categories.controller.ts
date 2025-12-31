import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Headers,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { SupabaseService } from '../supabase/supabase.service';

@Controller('categories')
export class CategoriesController {
  constructor(
    private categoriesService: CategoriesService,
    private supabase: SupabaseService,
  ) {}

  private async getUserId(token: string): Promise<string> {
    const { data, error } = await this.supabase.client.auth.getUser(token);
    if (error || !data.user) throw new Error('Unauthorized');
    return data.user.id;
  }

  @Post()
  async create(
    @Body() body: { name: string },
    @Headers('authorization') authHeader: string,
  ) {
    const token = authHeader?.replace('Bearer ', '');
    const userId = await this.getUserId(token);
    return this.categoriesService.create(body.name, userId);
  }

  @Get()
  async getAll(@Headers('authorization') authHeader: string) {
    const token = authHeader?.replace('Bearer ', '');
    const userId = await this.getUserId(token);
    return this.categoriesService.getAll(userId);
  }

  @Delete(':id')
  async delete(
    @Param('id') id: string,
    @Headers('authorization') authHeader: string,
  ) {
    const token = authHeader?.replace('Bearer ', '');
    const userId = await this.getUserId(token);
    return this.categoriesService.delete(id, userId);
  }
}
