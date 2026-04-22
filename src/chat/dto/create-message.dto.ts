import { IsInt, IsString } from 'class-validator';

export class CreateMessageDto {
  @IsInt()
  senderId!: number;

  @IsString()
  content!: string;
}