import { ApiProperty } from '@nestjs/swagger';

export class Product {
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

  @ApiProperty({ example: 'https://miapp.com/images/pizza.png' })
  image: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
