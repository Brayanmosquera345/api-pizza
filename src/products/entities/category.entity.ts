import { ApiProperty } from '@nestjs/swagger';

export class Category {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Pizza' })
  name: string;

  @ApiProperty({ example: 'Pizza y tomate' })
  description: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
