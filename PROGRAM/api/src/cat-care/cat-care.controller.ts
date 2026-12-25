import { Controller, Get, Param, Query } from '@nestjs/common';
import { CatCareService } from './cat-care.service';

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
}
