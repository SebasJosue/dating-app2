import { Injectable, Inject } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Match } from '../generated/prisma/index.js';

@Injectable()
export class MatchService {
  constructor(
    @Inject(PrismaService) 
    private readonly prisma: PrismaService,
  ) {}

  async getMatches(userId: number): Promise<Match[]> {
    return this.prisma.match.findMany({
      where: {
        OR: [
          { user1Id: userId },
          { user2Id: userId },
        ],
      },
      include: {
        user1: true,
        user2: true,
      },
    });
  }

  async removeMatch(id: number): Promise<Match> {
    return this.prisma.match.delete({
      where: { id },
    });
  }
}