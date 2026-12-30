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
import { CatpediaService } from './catpedia.service';
import type { CreateCatpediaDto } from './dto/create-catpedia.dto';
import type { UpdateCatpediaDto } from './dto/update-catpedia.dto';

@Controller('catpedia')
export class CatpediaController {
  constructor(private readonly catpediaService: CatpediaService) {}

  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('breed') breed?: string,
    @Query('q') q?: string,
    @Query('search') search?: string,
  ) {
    return this.catpediaService.findAll({ category, breed, q, search });
  }

  @Get('categories')
  findCategories() {
    return this.catpediaService.findCategories();
  }

  @Get(':idOrSlug')
  findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.catpediaService.findOne(idOrSlug);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() body: CreateCatpediaDto) {
    return this.catpediaService.create(body);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCatpediaDto,
  ) {
    return this.catpediaService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.catpediaService.remove(id);
  }
}
