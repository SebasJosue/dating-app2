import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "./profile.prisma",

  datasource: {
    url: process.env.DATABASE_URL_PROFILE,
  },
});