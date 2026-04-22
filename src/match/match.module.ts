// src/match/match.module.ts
import { Module } from '@nestjs/common';
import { MatchService } from './match.service.js';
import { MatchController } from './match.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule], 
  providers: [MatchService],
  controllers: [MatchController],
})
export class MatchModule {}