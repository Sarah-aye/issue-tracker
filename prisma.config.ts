import "dotenv/config";

import { defineConfig } from "@prisma/config";
// throw new Error("CONFIG IS BEING READ");

export default defineConfig({
  schema: "./prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL!,
  },
});
