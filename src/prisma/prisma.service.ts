import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';

import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient as UsersClient } from '../generated/prisma/users/index.js';

import { PrismaClient as ChatClient } from '../generated/prisma/chat/index.js';

import { PrismaClient as MusicClient } from '../generated/prisma/music/index.js';

import { PrismaClient as ProfileClient } from '../generated/prisma/profile/index.js';

import { PrismaClient as InteractionsClient } from '../generated/prisma/interactions/index.js';

import { PrismaClient as PostsClient } from '../generated/prisma/posts/index.js';

@Injectable()
export class PrismaService
  implements OnModuleInit, OnModuleDestroy
{
  public user: UsersClient['user'];

  public message: ChatClient['message'];

  public musicPreference:
    MusicClient['musicPreference'];

  public profileField:
    ProfileClient['profileField'];

  public like:
    InteractionsClient['like'];

  public match:
    InteractionsClient['match'];

  public post:
    PostsClient['post'];

  private readonly usersClient =
    new UsersClient({
      adapter: new PrismaPg({
        connectionString:
          process.env.DATABASE_URL_USERS!,
      }),
    });

  private readonly chatClient =
    new ChatClient({
      adapter: new PrismaPg({
        connectionString:
          process.env.DATABASE_URL_CHAT!,
      }),
    });

  private readonly musicClient =
    new MusicClient({
      adapter: new PrismaPg({
        connectionString:
          process.env.DATABASE_URL_MUSIC!,
      }),
    });

  private readonly profileClient =
    new ProfileClient({
      adapter: new PrismaPg({
        connectionString:
          process.env.DATABASE_URL_PROFILE!,
      }),
    });

  private readonly interactionsClient =
    new InteractionsClient({
      adapter: new PrismaPg({
        connectionString:
          process.env.DATABASE_URL_INTERACTIONS!,
      }),
    });

  private readonly postsClient =
    new PostsClient({
      adapter: new PrismaPg({
        connectionString:
          process.env.DATABASE_URL_POSTS!,
      }),
    });

  constructor() {
    this.user =
      this.usersClient.user;

    this.message =
      this.chatClient.message;

    this.musicPreference =
      this.musicClient.musicPreference;

    this.profileField =
      this.profileClient.profileField;

    this.like =
      this.interactionsClient.like;

    this.match =
      this.interactionsClient.match;

    this.post =
      this.postsClient.post;
  }

  async onModuleInit(): Promise<void> {
    await this.usersClient.$connect();

    await this.chatClient.$connect();

    await this.musicClient.$connect();

    await this.profileClient.$connect();

    await this.interactionsClient.$connect();

    await this.postsClient.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.usersClient.$disconnect();

    await this.chatClient.$disconnect();

    await this.musicClient.$disconnect();

    await this.profileClient.$disconnect();

    await this.interactionsClient.$disconnect();

    await this.postsClient.$disconnect();
  }
}