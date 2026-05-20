import {
  Injectable,
  BadRequestException,
  Inject,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UserService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async create(data: CreateUserDto) {
    try {
      return await this.prisma.user.create({
        data,
      });
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error
      ) {
        const prismaError = error as {
          code?: string;
        };

        if (prismaError.code === 'P2002') {
          throw new BadRequestException(
            'El email ya existe',
          );
        }
      }

      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al crear usuario',
      );
    }
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new BadRequestException(
        'Usuario no encontrado',
      );
    }

    return user;
  }

  async update(
    id: number,
    data: Partial<CreateUserDto>,
  ) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}