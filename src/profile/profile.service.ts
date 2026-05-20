import {
  Injectable,
  Inject,
  BadRequestException,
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
      if (error instanceof Error) {
        throw new BadRequestException(error.message);
      }

      throw new BadRequestException(
        'Error al crear perfil',
      );
    }
  }

  async findAll() {
    return this.prisma.profileField.findMany();
  }

  async findOne(id: number) {
    return this.prisma.profileField.findUnique({
      where: { id },
    });
  }

  async update(
    id: number,
    data: Partial<CreateProfileDto>,
  ) {
    return this.prisma.profileField.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.profileField.delete({
      where: { id },
    });
  }
}