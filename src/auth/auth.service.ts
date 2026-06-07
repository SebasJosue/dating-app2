import {
  Injectable,
  Inject,
  BadRequestException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AuthService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,

    @Inject(JwtService)
    private readonly jwtService: JwtService,
  ) {}

  async register(
    name: string,
    email: string,
    password: string,
    age: number,
  ) {
    const existingUser =
      await this.prisma.user.findUnique({
        where: { email },
      });

    if (existingUser) {
      throw new BadRequestException(
        'El email ya existe',
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user =
      await this.prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          age,
        },
      });

    const token =
      await this.jwtService.signAsync({
        sub: user.id,
        email: user.email,
      });

    return {
      token,
      user,
    };
  }

  async login(email: string, password: string) {
    const user =
      await this.prisma.user.findUnique({
        where: { email },
      });

    if (!user) {
      throw new BadRequestException(
        'Usuario no encontrado',
      );
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password,
      );

    if (!validPassword) {
      throw new BadRequestException(
        'Contraseña incorrecta',
      );
    }

    const token =
      await this.jwtService.signAsync({
        sub: user.id,
        email: user.email,
      });

    return {
      token,
      user,
    };
  }
}