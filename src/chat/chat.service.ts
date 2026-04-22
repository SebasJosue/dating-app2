import { Injectable, Inject } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { Message } from '../generated/prisma/index.js';

@Injectable()
export class ChatService {
  constructor(
    @Inject(PrismaService) 
    private readonly prisma: PrismaService,
  ) {}

  async sendMessage(data: CreateMessageDto): Promise<Message> {
    return this.prisma.message.create({
      data,
    });
  }

  async getMessages(): Promise<Message[]> {
    return this.prisma.message.findMany({
      include: {
        sender: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async updateMessage(
    id: number,
    data: Partial<CreateMessageDto>,
  ): Promise<Message> {
    return this.prisma.message.update({
      where: { id },
      data,
    });
  }

  async deleteMessage(id: number): Promise<Message> {
    return this.prisma.message.delete({
      where: { id },
    });
  }
}