import {
  IsInt,
  IsString,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateMusicDto {
  @Type(() => Number)
  @IsInt()
  userId!: number;

  @IsString()
  genre!: string;

  @IsString()
  artist!: string;
}