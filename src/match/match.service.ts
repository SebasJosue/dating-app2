import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MatchService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getMatches(userId: number) {
    return this.prisma.match.findMany({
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
    });
  }

  async removeMatch(id: number) {
    return this.prisma.match.delete({
      where: { id },
    });
  }
}