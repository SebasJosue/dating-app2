import 'dotenv/config';

import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/profile/profile.prisma',
  datasource: {
    url: env('DATABASE_URL_PROFILE'),
  },
});