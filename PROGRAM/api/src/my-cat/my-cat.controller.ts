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
import type { CreateMyCatDto, UpdateMyCatDto } from './dto/my-cat.dto';
import { MyCatService } from './my-cat.service';

@Controller('my-cat')
export class MyCatController {
  constructor(private readonly myCatService: MyCatService) {}

  @Get()
  findAll(@Query('userId') userId?: string) {
    return this.myCatService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.myCatService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateMyCatDto) {
    return this.myCatService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateMyCatDto,
  ) {
    return this.myCatService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.myCatService.remove(id);
  }
}
