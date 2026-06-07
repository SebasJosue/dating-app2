import {
  Injectable,
  Inject,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateLikeDto } from './dto/create-like.dto.js';

@Injectable()
export class LikeService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async giveLike(data: CreateLikeDto) {
    try {
      const { fromUserId, toUserId, type } = data;

      if (fromUserId === toUserId) {
        throw new BadRequestException(
          'No puedes darte like a ti mismo',
        );
      }

      const existingLike =
        await this.prisma.like.findFirst({
          where: {
            fromUserId,
            toUserId,
          },
        });

      if (existingLike) {
        return {
          message: 'Ya diste like a este usuario',
        };
      }

      await this.prisma.like.create({
        data: {
          fromUserId,
          toUserId,
          type,
        },
      });

      const reverseLike =
        await this.prisma.like.findFirst({
          where: {
            fromUserId: toUserId,
            toUserId: fromUserId,
          },
        });

      if (reverseLike) {
        const match =
          await this.prisma.match.create({
            data: {
              user1Id: fromUserId,
              user2Id: toUserId,
            },
          });

        return {
          message: 'MATCH!',
          match,
        };
      }

      return {
        message: 'Like enviado',
      };
    } catch (error: unknown) {
      if (error instanceof BadRequestException) {
        throw error;
      }

      if (error instanceof Error) {
        throw new BadRequestException(error.message);
      }

      throw new BadRequestException('Error al dar like');
    }
  }

  async removeLike(id: number) {
    try {
      return await this.prisma.like.delete({
        where: { id },
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(error.message);
      }

      throw new BadRequestException('Error al eliminar like');
    }
  }
}