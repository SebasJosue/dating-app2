import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';

import { PrismaModule } from './prisma/prisma.module.js';
import { UserModule } from './user/user.module.js';
import { LikeModule } from './like/like.module.js';
import { MatchModule } from './match/match.module.js';
import { ChatModule } from './chat/chat.module.js';

@Module({
  imports: [
    PrismaModule, 
    UserModule,
    LikeModule,
    MatchModule,
    ChatModule,
  ],
  controllers: [AppController],
})
export class AppModule {}