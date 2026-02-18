import { defineConfig } from '@mikro-orm/mongodb';

export default defineConfig({
  entities: ['./dist/entities'],
  entitiesTs: ['./src/entities'],
  dbName: 'portofolio-creative', // Based on .env
  clientUrl: process.env.DATABASE_URL || 'mongodb://localhost:27017/portofolio-creative',
  debug: process.env.NODE_ENV !== 'production',
  migrations: {
    path: './dist/migrations',
    pathTs: './src/migrations',
  },
});