import 'dotenv/config';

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
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public user: UsersClient['user'];
  public message: ChatClient['message'];
  public musicPreference: MusicClient['musicPreference'];
  public profileField: ProfileClient['profileField'];
  public like: InteractionsClient['like'];
  public match: InteractionsClient['match'];
  public post: PostsClient['post'];

  private readonly usersClient: UsersClient;
  private readonly chatClient: ChatClient;
  private readonly musicClient: MusicClient;
  private readonly profileClient: ProfileClient;
  private readonly interactionsClient: InteractionsClient;
  private readonly postsClient: PostsClient;

  constructor() {
    this.usersClient = new UsersClient({
      adapter: new PrismaPg({
        connectionString: this.getDatabaseUrl('DATABASE_URL_USERS'),
      }),
    });

    this.chatClient = new ChatClient({
      adapter: new PrismaPg({
        connectionString: this.getDatabaseUrl('DATABASE_URL_CHAT'),
      }),
    });

    this.musicClient = new MusicClient({
      adapter: new PrismaPg({
        connectionString: this.getDatabaseUrl('DATABASE_URL_MUSIC'),
      }),
    });

    this.profileClient = new ProfileClient({
      adapter: new PrismaPg({
        connectionString: this.getDatabaseUrl('DATABASE_URL_PROFILE'),
      }),
    });

    this.interactionsClient = new InteractionsClient({
      adapter: new PrismaPg({
        connectionString: this.getDatabaseUrl('DATABASE_URL_INTERACTIONS'),
      }),
    });

    this.postsClient = new PostsClient({
      adapter: new PrismaPg({
        connectionString: this.getDatabaseUrl('DATABASE_URL_POSTS'),
      }),
    });

    this.user = this.requireDelegate(
      this.usersClient.user,
      'user',
      'users',
    );

    this.message = this.requireDelegate(
      this.chatClient.message,
      'message',
      'chat',
    );

    this.musicPreference = this.requireDelegate(
      this.musicClient.musicPreference,
      'musicPreference',
      'music',
    );

    this.profileField = this.requireDelegate(
      this.profileClient.profileField,
      'profileField',
      'profile',
    );

    this.like = this.requireDelegate(
      this.interactionsClient.like,
      'like',
      'interactions',
    );

    this.match = this.requireDelegate(
      this.interactionsClient.match,
      'match',
      'interactions',
    );

    this.post = this.requireDelegate(
      this.postsClient.post,
      'post',
      'posts',
    );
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

  private getDatabaseUrl(name: string): string {
    const value = process.env[name];

    if (!value) {
      throw new Error(`Falta la variable de entorno ${name}`);
    }

    return value;
  }

  private requireDelegate<T>(
    delegate: T | undefined,
    delegateName: string,
    clientName: string,
  ): T {
    if (!delegate) {
      throw new Error(
        `El cliente Prisma "${clientName}" no tiene el modelo "${delegateName}". Revisa el nombre del model en prisma/${clientName}/schema.prisma y vuelve a ejecutar prisma generate.`,
      );
    }

    return delegate;
  }
}