import {
  Controller,
  Post,
  Get,
 Patch,
  Delete,
 Body,
  Param,
  Inject,
} from '@nestjs/common';

import { MusicService } from './music.service.js';

import { CreateMusicDto } from './dto/create-music.dto.js';

@Controller('music')
export class MusicController {
  constructor(
    @Inject(MusicService)
    private readonly musicService: MusicService,
  ) {}

  @Post()
  create(@Body() body: CreateMusicDto) {
    return this.musicService.create(body);
  }

  @Get()
  findAll() {
    return this.musicService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.musicService.findOne(Number(id));
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<CreateMusicDto>,
  ) {
    return this.musicService.update(
      Number(id),
      body,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.musicService.remove(Number(id));
  }
}