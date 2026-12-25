import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CatpediaService } from './catpedia.service';
import type { CreateCatpediaDto } from './dto/create-catpedia.dto';

@Controller('catpedia')
export class CatpediaController {
  constructor(private readonly catpediaService: CatpediaService) {}

  @Get()
  findAll(
    @Query('breed') breed?: string,
    @Query('q') q?: string,
    @Query('search') search?: string,
  ) {
    return this.catpediaService.findAll({ breed, q, search });
  }

  @Get(':idOrSlug')
  findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.catpediaService.findOne(idOrSlug);
  }

  @Post()
  create(@Body() body: CreateCatpediaDto) {
    return this.catpediaService.create(body);
  }
}
