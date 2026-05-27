import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateMusicDto } from './dto/create-music.dto.js';

@Injectable()
export class MusicService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(data: CreateMusicDto) {
    try {
      return await this.prisma.musicPreference.create({
        data,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al crear preferencia musical',
      );
    }
  }

  async findAll() {
    return this.prisma.musicPreference.findMany();
  }

  async findOne(id: number) {
    const music =
      await this.prisma.musicPreference.findUnique({
        where: { id },
      });

    if (!music) {
      throw new BadRequestException(
        'Preferencia musical no encontrada',
      );
    }

    return music;
  }

  async update(
    id: number,
    data: Partial<CreateMusicDto>,
  ) {
    return this.prisma.musicPreference.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.musicPreference.delete({
      where: { id },
    });
  }
}