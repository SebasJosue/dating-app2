import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  Inject,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

import { LikeService } from './like.service.js';

import { CreateLikeDto } from './dto/create-like.dto.js';

@Controller('like')
export class LikeController {
  constructor(
    @Inject(LikeService)
    private readonly likeService: LikeService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  like(@Body() body: CreateLikeDto) {
    return this.likeService.giveLike(body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.likeService.removeLike(
      Number(id),
    );
  }
}