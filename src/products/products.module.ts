import { Module } from '@nestjs/common';
import { ProductsService } from './services/products.service';
import { ProductsController } from './controller/products.controller';
import { CategoryController } from './controller/category.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ProductRepository } from './repositories/product.repository';
import { CategoryService } from './services/category.service';
import { CategoryRepository } from './repositories/category.repository';
import { IngredientController } from './controller/ingredient.controller';
import { IngredientService } from './services/ingredient.service';
import { IngredientRepository } from './repositories/ingredient.repository';

@Module({
  controllers: [ProductsController, CategoryController, IngredientController],
  providers: [
    ProductsService,
    ProductRepository,
    CategoryService,
    CategoryRepository,
    IngredientService,
    IngredientRepository,
  ],
  imports: [PrismaModule],
})
export class ProductsModule {}
