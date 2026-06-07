import { IsInt, IsString } from 'class-validator';

import { Type } from 'class-transformer';

export class CreateMessageDto {
  @Type(() => Number)
  @IsInt()
  senderId!: number;

  @Type(() => Number)
  @IsInt()
  receiverId!: number;

  @IsString()
  content!: string;
}