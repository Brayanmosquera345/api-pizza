import { Module } from '@nestjs/common';
import { ProductsService } from './services/products.service';
import { ProductsController } from './controller/products.controller';
import { CategoryController } from './controller/category.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ProductRepository } from './repositories/product.repository';
import { CategoryService } from './services/category.service';
import { CategoryRepository } from './repositories/category.repository';

@Module({
  controllers: [ProductsController, CategoryController],
  providers: [ProductsService, ProductRepository, CategoryService, CategoryRepository],
  imports: [PrismaModule],
})
export class ProductsModule {}
