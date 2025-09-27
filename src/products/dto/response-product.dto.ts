import { ApiProperty } from '@nestjs/swagger';

export class ResponseIngredientDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'Tomate' })
  name: string;
  @ApiProperty({ example: 'Tomate de verano' })
  description: string;
  @ApiProperty({ example: 25 })
  price: number;
}

export class ResponseProductDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'Pizza Margarita' })
  name: string;
  @ApiProperty({ example: 25000 })
  price: number;
  @ApiProperty({ example: 'Clásica pizza con queso y tomate' })
  description: string;
  @ApiProperty({ example: 2 })
  categoryId: number;
  @ApiProperty({ example: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg' })
  image: string;
  @ApiProperty({ example: [] })
  ingredients: ResponseIngredientDto[];
}
