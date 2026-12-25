import { Module } from '@nestjs/common';
import { CatCareController } from './cat-care.controller';
import { CatCareService } from './cat-care.service';

@Module({
  controllers: [CatCareController],
  providers: [CatCareService],
})
export class CatCareModule {}
