import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  Inject,
} from '@nestjs/common';

import { LikeService } from './like.service.js';
import { CreateLikeDto } from './dto/create-like.dto.js';

@Controller('like')
export class LikeController {
  constructor(
    @Inject(LikeService) // 🔥 ESTO SOLUCIONA TU ERROR
    private readonly likeService: LikeService,
  ) {}

  @Post()
  like(@Body() body: CreateLikeDto) {
    return this.likeService.giveLike(body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.likeService.removeLike(Number(id));
  }
}