export class ResponseIngredientDto {
  id: number;
  name: string;
  description: string;
  price: number;
}

export class ResponseProductDto {
  id: number;
  name: string;
  price: number;
  state: boolean;
  description: string;
  categoryId: number;
  image: string;
  ingredients: ResponseIngredientDto[];
}
