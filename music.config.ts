import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "./music.prisma",

  datasource: {
    url: process.env.DATABASE_URL_MUSIC,
  },
});