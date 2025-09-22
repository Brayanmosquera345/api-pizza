import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Category } from '@prisma/client';
import { CreateCategoryDto } from '../dto/category/create-category.dto';

@Injectable()
export class CategoryRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateCategoryDto): Promise<Category> {
    return await this.prisma.category.create({ data });
  }

  async findAll(): Promise<Category[]> {
    return await this.prisma.category.findMany();
  }

  async findOne(id: number): Promise<Category | null> {
    return await this.prisma.category.findUnique({ where: { id } });
  }

  async update(id: number, data: Partial<Category>): Promise<Category> {
    return await this.prisma.category.update({ where: { id }, data });
  }

  async remove(id: number): Promise<Category> {
    return await this.prisma.category.delete({ where: { id } });
  }
}
