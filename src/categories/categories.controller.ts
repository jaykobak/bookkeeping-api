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

@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Post()
  async create(
    @Body() body: { name: string },
    @Headers('userid') userId: string,
  ) {
    return this.categoriesService.create(body.name, userId);
  }

  @Get()
  async getAll(@Headers('userid') userId: string) {
    return this.categoriesService.getAll(userId);
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Headers('userid') userId: string) {
    return this.categoriesService.delete(id, userId);
  }
}
