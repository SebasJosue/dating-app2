import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProfileDto } from './dto/create-profile.dto.js';

@Injectable()
export class ProfileService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async create(data: CreateProfileDto) {
    try {
      return await this.prisma.profileField.create({
        data,
      });
    } catch (error: unknown) {
      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async findAll() {
    try {
      return await this.prisma.profileField.findMany({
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
      const profile = await this.prisma.profileField.findUnique({
        where: { id },
      });

      if (!profile) {
        throw new NotFoundException('Perfil no encontrado');
      }

      return profile;
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async update(id: number, data: Partial<CreateProfileDto>) {
    try {
      return await this.prisma.profileField.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      throw new BadRequestException(this.getErrorMessage(error));
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.profileField.delete({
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

    return 'Error al procesar perfil';
  }
}