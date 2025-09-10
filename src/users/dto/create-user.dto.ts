import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsOptional,
  IsInt,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'User email address',
    example: 'john@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User password',
    example: 'securePassword123',
    minLength: 6,
  })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    description: 'User full name',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    description: 'User phone number',
    example: '+57123456789',
  })
  // phone is optional
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'User age',
    example: 25,
    minimum: 0,
    maximum: 100,
  })
  // transform incoming value to number and validate as integer between 0 and 100
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(100)
  age: number;
}
