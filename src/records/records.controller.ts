import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Headers,
} from '@nestjs/common';
import { RecordsService } from './records.service';

@Controller('records')
export class RecordsController {
  constructor(private recordsService: RecordsService) {}

  @Post()
  async create(
    @Body()
    body: {
      categoryId: string;
      amount: number;
      type: string;
      description: string;
      date: string;
    },
    @Headers('userid') userId: string,
  ) {
    return this.recordsService.create({ ...body, userId });
  }

  @Get()
  async getAll(@Headers('userid') userId: string) {
    return this.recordsService.getAll(userId);
  }

  @Get(':id')
  async getOne(@Param('id') id: string, @Headers('userid') userId: string) {
    return this.recordsService.getOne(id, userId);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body()
    body: {
      categoryId?: string;
      amount?: number;
      type?: string;
      description?: string;
      date?: string;
    },
    @Headers('userid') userId: string,
  ) {
    return this.recordsService.update(id, userId, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Headers('userid') userId: string) {
    return this.recordsService.delete(id, userId);
  }
}
