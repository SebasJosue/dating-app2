import {
  Controller,
  Get,
  Delete,
  Param,
  Inject,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

import { MatchService } from './match.service.js';

@Controller('match')
export class MatchController {
  constructor(
    @Inject(MatchService)
    private readonly matchService: MatchService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get(':userId')
  get(@Param('userId') userId: string) {
    return this.matchService.getMatches(
      Number(userId),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.matchService.removeMatch(
      Number(id),
    );
  }
}