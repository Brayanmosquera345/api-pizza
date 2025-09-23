import { Injectable } from '@nestjs/common';
import { IngredientRepository } from '../repositories/ingredient.repository';
import { CreateIngredientDto } from '../dto/ingredient/create-ingredient.dto';
import { UpdateIngredientDto } from '../dto/ingredient/update-ingredient.dto';

@Injectable()
export class IngredientService {
  constructor(private ingredientRepository: IngredientRepository) {}

  async create(data: CreateIngredientDto): Promise<any> {
    return await this.ingredientRepository.create(data);
  }

  async findAll(): Promise<any> {
    return await this.ingredientRepository.findAll();
  }

  async findOne(id: number): Promise<any> {
    return await this.ingredientRepository.findOne(id);
  }

  async update(id: number, data: UpdateIngredientDto): Promise<any> {
    return await this.ingredientRepository.update(id, data);
  }

  async remove(id: number): Promise<any> {
    return await this.ingredientRepository.remove(id);
  }
}
