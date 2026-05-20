import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';

import { PrismaModule } from './prisma/prisma.module.js';
import { UserModule } from './user/user.module.js';
import { LikeModule } from './like/like.module.js';
import { MatchModule } from './match/match.module.js';
import { ChatModule } from './chat/chat.module.js';
import { ProfileModule } from './profile/profile.module.js';
import { AuthModule } from './auth/auth.module.js';
import { MusicModule } from './music/music.module.js';

@Module({
  imports: [
    PrismaModule, 
    UserModule,
    LikeModule,
    MatchModule,
    ChatModule,
    ProfileModule,
    AuthModule,
    MusicModule,
  ],
  controllers: [AppController],
})
export class AppModule {}