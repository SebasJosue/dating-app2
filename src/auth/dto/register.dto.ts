import {
  IsEmail,
  IsInt,
  IsString,
  MinLength,
} from 'class-validator';

import { Type } from 'class-transformer';

export class RegisterDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @MinLength(6)
  password!: string;

  @Type(() => Number)
  @IsInt()
  age!: number;
}