import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Ines Bouguerra' })
  @IsString()
  @MinLength(2)
  fullName!: string;

  @ApiProperty({ example: 'ines@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: '22123456', description: 'Mobile tunisien, 8 chiffres, préfixe 2, 4, 5 ou 9. +216 accepté.' })
  @Matches(/^(?:\+216)?[2459]\d{7}$/)
  phoneNumber!: string;

  @ApiProperty({ example: 'cafe123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ example: 'beango@gmail.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'beango' })
  @IsString()
  @MinLength(1)
  password!: string;
}
