import 'dotenv/config';

import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/posts/posts.prisma',
  datasource: {
    url: env('DATABASE_URL_POSTS'),
  },
});