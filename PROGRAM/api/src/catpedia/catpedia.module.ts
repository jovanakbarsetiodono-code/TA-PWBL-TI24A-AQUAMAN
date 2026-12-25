import { Module } from '@nestjs/common';
import { CatpediaController } from './catpedia.controller';
import { CatpediaService } from './catpedia.service';

@Module({
  controllers: [CatpediaController],
  providers: [CatpediaService],
})
export class CatpediaModule {}
