// src/chat/chat.module.ts
import { Module } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { ChatController } from './chat.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule], 
  providers: [ChatService],
  controllers: [ChatController],
})
export class ChatModule {}