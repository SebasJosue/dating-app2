import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module.js';

import { LikeController } from './like.controller.js';

import { LikeService } from './like.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [LikeController],
  providers: [LikeService],
})
export class LikeModule {}