import { IsEnum, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export enum LikeType {
  LIKE = 'LIKE',
  DISLIKE = 'DISLIKE',
  SUPERLIKE = 'SUPERLIKE',
}

export class CreateLikeDto {
  @Type(() => Number)
  @IsInt()
  fromUserId!: number;

  @Type(() => Number)
  @IsInt()
  toUserId!: number;

  @IsEnum(LikeType)
  type!: LikeType;
}