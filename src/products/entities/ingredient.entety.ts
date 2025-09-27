import { ApiProperty } from '@nestjs/swagger';

export class Ingredient {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Tomate' })
  name: string;

  @ApiProperty({ example: 'Tomate de verano' })
  description: string;

  @ApiProperty({ example: 25 })
  price: number;

  @ApiProperty({ example: 1 })
  productId: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
