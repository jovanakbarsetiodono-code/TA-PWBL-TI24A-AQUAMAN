import { Controller, Get, Param, Query } from '@nestjs/common';
import { CatpediaService } from './catpedia.service';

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
}
