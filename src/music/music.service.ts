import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMusicDto } from './dto/create-music.dto.js';

@Injectable()
export class MusicService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async create(data: CreateMusicDto) {
    try {
      return await this.prisma.musicPreference.create({
        data,
      });
    } catch (error: unknown) {
      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async findAll() {
    try {
      return await this.prisma.musicPreference.findMany({
        orderBy: {
          createdAt: 'desc',
        },
      });
    } catch (error: unknown) {
      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async findOne(id: number) {
    try {
      const music = await this.prisma.musicPreference.findUnique({
        where: { id },
      });

      if (!music) {
        throw new NotFoundException('Preferencia musical no encontrada');
      }

      return music;
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async update(id: number, data: Partial<CreateMusicDto>) {
    try {
      return await this.prisma.musicPreference.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.musicPreference.delete({
        where: { id },
      });
    } catch (error: unknown) {
      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return 'Error al procesar preferencia musical';
  }
}