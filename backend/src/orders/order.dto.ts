import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { Fulfillment, OrderStatus } from './order.entity';

export class CreateOrderItemDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsUUID()
  productId?: string;

  @ApiProperty({ example: 'Creamy Latte' })
  @IsString()
  name!: string;

  @ApiProperty({ required: false, example: 'medium' })
  @IsOptional()
  @IsString()
  size?: string;

  @ApiProperty({ example: 9 })
  @IsNumber()
  @Min(0)
  unitPrice!: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  quantity!: number;
}

export class CreateOrderDto {
  @ApiProperty({ required: false, example: 'Ines Bouguerra' })
  @IsOptional()
  @IsString()
  customer?: string;

  @ApiProperty({ required: false, example: 'Hot, medium, oat milk' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: ['On Site', 'Delivery'], example: 'On Site' })
  @IsIn(['On Site', 'Delivery'])
  fulfillment!: Fulfillment;

  @ApiProperty({ type: [CreateOrderItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items!: CreateOrderItemDto[];
}

export class UpdateOrderDto {
  @ApiProperty({ enum: ['new', 'preparing', 'ready', 'delivered'] })
  @IsIn(['new', 'preparing', 'ready', 'delivered'])
  status!: OrderStatus;
}
