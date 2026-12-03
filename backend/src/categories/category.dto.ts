import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString, Matches, MinLength } from 'class-validator';
import { CatalogKind } from './category.entity';

export class CategoryDto {
  @ApiProperty({ example: 'coffee' })
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug!: string;

  @ApiProperty({ example: 'Coffee' })
  @IsString()
  @MinLength(2)
  label!: string;

  @ApiProperty({ enum: ['drinks', 'bakeries', 'ice-cream'] })
  @IsIn(['drinks', 'bakeries', 'ice-cream'])
  kind!: CatalogKind;
}
