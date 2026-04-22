import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Inject,
} from '@nestjs/common';

import { ChatService } from './chat.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';

@Controller('chat')
export class ChatController {
  constructor(
    @Inject(ChatService) // 🔥 CLAVE
    private readonly chatService: ChatService,
  ) {}

  @Post()
  send(@Body() body: CreateMessageDto) {
    return this.chatService.sendMessage(body);
  }

  @Get()
  get() {
    return this.chatService.getMessages();
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<CreateMessageDto>,
  ) {
    return this.chatService.updateMessage(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chatService.deleteMessage(Number(id));
  }
}