import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CatCareService } from './cat-care.service';
import type { CreateCatCareDto } from './dto/create-cat-care.dto';
import type { UpdateCatCareDto } from './dto/update-cat-care.dto';

@Controller('cat-care')
export class CatCareController {
  constructor(private readonly catCareService: CatCareService) {}

  @Get()
  findAll(
    @Query('topic') topic?: string,
    @Query('q') q?: string,
    @Query('search') search?: string,
  ) {
    return this.catCareService.findAll({ topic, q, search });
  }

  @Get(':idOrSlug')
  findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.catCareService.findOne(idOrSlug);
  }

  @Post()
  create(@Body() body: CreateCatCareDto) {
    return this.catCareService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCatCareDto,
  ) {
    return this.catCareService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.catCareService.remove(id);
  }
}
