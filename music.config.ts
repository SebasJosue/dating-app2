import 'dotenv/config';

import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/music/music.prisma',
  datasource: {
    url: env('DATABASE_URL_MUSIC'),
  },
});