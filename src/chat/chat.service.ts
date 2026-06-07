import {
  Injectable,
  Inject,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateMessageDto } from './dto/create-message.dto.js';

@Injectable()
export class ChatService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async sendMessage(data: CreateMessageDto) {
    try {
      return await this.prisma.message.create({
        data,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al enviar mensaje',
      );
    }
  }

  async getMessages() {
    try {
      return await this.prisma.message.findMany({
        orderBy: {
          createdAt: 'asc',
        },
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al obtener mensajes',
      );
    }
  }

  async updateMessage(
    id: number,
    data: Partial<CreateMessageDto>,
  ) {
    try {
      return await this.prisma.message.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al actualizar mensaje',
      );
    }
  }

  async deleteMessage(id: number) {
    try {
      return await this.prisma.message.delete({
        where: { id },
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al eliminar mensaje',
      );
    }
  }
}