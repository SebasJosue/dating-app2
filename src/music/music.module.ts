import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module.js';

import { MusicController } from './music.controller.js';

import { MusicService } from './music.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [MusicController],
  providers: [MusicService],
})
export class MusicModule {}