import {
  Injectable,
  Inject,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MatchService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
  ) {}

  async getMatches(userId: number) {
    try {
      return await this.prisma.match.findMany({
        where: {
          OR: [
            {
              user1Id: userId,
            },
            {
              user2Id: userId,
            },
          ],
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al obtener matches',
      );
    }
  }

  async removeMatch(id: number) {
    try {
      return await this.prisma.match.delete({
        where: { id },
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          error.message,
        );
      }

      throw new BadRequestException(
        'Error al eliminar match',
      );
    }
  }
}