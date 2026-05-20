import {
  Injectable,
  Inject,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateMessageDto } from './dto/create-message.dto.js';

@Injectable()
export class ChatService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async sendMessage(
    data: CreateMessageDto,
  ) {
    return this.prisma.message.create({
      data,
    });
  }

  async getMessages() {
    return this.prisma.message.findMany({
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async updateMessage(
    id: number,
    data: Partial<CreateMessageDto>,
  ) {
    return this.prisma.message.update({
      where: { id },
      data,
    });
  }

  async deleteMessage(id: number) {
    return this.prisma.message.delete({
      where: { id },
    });
  }
}