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
    } catch (error: any) {
      console.error('🔥 Prisma error (create user):', error);

      if (error.code === 'P2002') {
        throw new BadRequestException('El email ya existe');
      }

      throw new BadRequestException(
        error.message || 'Error al crear usuario',
      );
    }
  }

  async findAll() {
    return await this.prisma.user.findMany();
  }

  // 🔥 NUEVO MÉTODO
  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new BadRequestException('Usuario no encontrado');
    }

    return user;
  }

  async update(id: number, data: Partial<CreateUserDto>) {
    return await this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return await this.prisma.user.delete({
      where: { id },
    });
  }
}