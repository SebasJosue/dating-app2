import 'dotenv/config';

import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/chat/chat.prisma',
  datasource: {
    url: env('DATABASE_URL_CHAT'),
  },
});