import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CartModule } from './cart/cart.module';
import { CatCareModule } from './cat-care/cat-care.module';
import { CategoriesModule } from './categories/categories.module';
import { CatpediaModule } from './catpedia/catpedia.module';
import { MyCatModule } from './my-cat/my-cat.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    PrismaModule,
    CategoriesModule,
    ProductsModule,
    AuthModule,
    CatpediaModule,
    CatCareModule,
    MyCatModule,
    CartModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
