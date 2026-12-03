import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class ProductDto {
  @ApiProperty({ example: 'Creamy Latte' })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({ example: 'Smooth espresso with steamed milk.' })
  @IsString()
  description!: string;

  @ApiProperty({ example: '/assets/cart/creamy-latte.png' })
  @IsString()
  image!: string;

  @ApiProperty({ example: 8 })
  @IsNumber()
  @Min(0)
  prix!: number;

  @ApiProperty({ example: 'coffee', description: 'Slug de la catégorie (coffee, freshy, muffins…).' })
  @IsString()
  category!: string;
}

export class ProductQuery {
  @ApiProperty({ required: false, example: 'coffee' })
  @IsOptional()
  @IsString()
  collection?: string;
}
