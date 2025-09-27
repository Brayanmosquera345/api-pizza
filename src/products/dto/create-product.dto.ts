import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Pizza Hawaiiana' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 25000 })
  @IsNotEmpty()
  @IsNumber()
  price: number;

  @ApiProperty({ example: 'Clásica pizza con queso y tomate' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({ example: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg' })
  @IsString()
  @IsNotEmpty()
  image: string;
}
