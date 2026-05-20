import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Inject,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

import { ChatService } from './chat.service.js';

import { CreateMessageDto } from './dto/create-message.dto.js';

@Controller('chat')
export class ChatController {
  constructor(
    @Inject(ChatService)
    private readonly chatService: ChatService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  send(@Body() body: CreateMessageDto) {
    return this.chatService.sendMessage(body);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  get() {
    return this.chatService.getMessages();
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    body: Partial<CreateMessageDto>,
  ) {
    return this.chatService.updateMessage(
      Number(id),
      body,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chatService.deleteMessage(
      Number(id),
    );
  }
}