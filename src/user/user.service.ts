import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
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
      if (this.isPrismaUniqueError(error)) {
        throw new BadRequestException(
          'El email ya existe',
        );
      }

      throw new BadRequestException(
        this.getErrorMessage(error),
      );
    }
  }

  async findAll() {
    try {
      return await this.prisma.user.findMany();
    } catch (error: unknown) {
      throw new BadRequestException(
        this.getErrorMessage(error),
      );
    }
  }

  async findOne(id: number) {
    try {
      const user =
        await this.prisma.user.findUnique({
          where: { id },
        });

      if (!user) {
        throw new NotFoundException(
          'Usuario no encontrado',
        );
      }

      return user;
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new BadRequestException(
        this.getErrorMessage(error),
      );
    }
  }

  async update(
    id: number,
    data: Partial<CreateUserDto>,
  ) {
    try {
      return await this.prisma.user.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      throw new BadRequestException(
        this.getErrorMessage(error),
      );
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.user.delete({
        where: { id },
      });
    } catch (error: unknown) {
      throw new BadRequestException(
        this.getErrorMessage(error),
      );
    }
  }

  private isPrismaUniqueError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: string }).code === 'P2002'
    );
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return 'Error al procesar usuario';
  }
}