import { Module } from '@nestjs/common';
import { MyCatController } from './my-cat.controller';
import { MyCatService } from './my-cat.service';

@Module({
  controllers: [MyCatController],
  providers: [MyCatService],
})
export class MyCatModule {}
