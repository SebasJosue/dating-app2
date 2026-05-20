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

import { ProfileService } from './profile.service.js';

import { CreateProfileDto } from './dto/create-profile.dto.js';

@Controller('profile')
export class ProfileController {
  constructor(
    @Inject(ProfileService)
    private readonly profileService: ProfileService,
  ) {}

  @Post()
  create(@Body() body: CreateProfileDto) {
    return this.profileService.create(body);
  }

  @Get()
  findAll() {
    return this.profileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profileService.findOne(Number(id));
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<CreateProfileDto>,
  ) {
    return this.profileService.update(
      Number(id),
      body,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profileService.remove(Number(id));
  }
}