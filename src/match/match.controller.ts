import {
  Controller,
  Get,
  Delete,
  Param,
  Inject,
} from '@nestjs/common';

import { MatchService } from './match.service.js';

@Controller('match')
export class MatchController {
  constructor(
    @Inject(MatchService) // 🔥 CLAVE
    private readonly matchService: MatchService,
  ) {}

  @Get(':userId')
  get(@Param('userId') userId: string) {
    return this.matchService.getMatches(Number(userId));
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.matchService.removeMatch(Number(id));
  }
}