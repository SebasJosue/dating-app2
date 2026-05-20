import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "./interactions.prisma",

  datasource: {
    url: process.env.DATABASE_URL_INTERACTIONS,
  },
});