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
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../auth/decorators/roles.decorator';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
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
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() body: CreateCatCareDto) {
    return this.catCareService.create(body);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCatCareDto,
  ) {
    return this.catCareService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.catCareService.remove(id);
  }
}
