import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Ingredient } from '@prisma/client';
import { CreateIngredientDto } from '../dto/ingredient/create-ingredient.dto';

@Injectable()
export class IngredientRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateIngredientDto): Promise<Ingredient> {
    return await this.prisma.ingredient.create({ data });
  }

  async findAll(): Promise<Ingredient[]> {
    return await this.prisma.ingredient.findMany();
  }

  async findOne(id: number): Promise<Ingredient | null> {
    return await this.prisma.ingredient.findUnique({ where: { id } });
  }

  async update(id: number, data: Partial<Ingredient>): Promise<Ingredient> {
    return await this.prisma.ingredient.update({ where: { id }, data });
  }

  async remove(id: number): Promise<Ingredient> {
    return await this.prisma.ingredient.delete({ where: { id } });
  }
}
