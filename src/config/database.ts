// src/config/database.ts
import { MikroORM } from '@mikro-orm/core';
import { MongoDriver } from '@mikro-orm/mongodb';
import config from '../mikro-orm.config';

let orm: MikroORM;

export const initDatabase = async (): Promise<MikroORM> => {
  if (!orm) {
    orm = await MikroORM.init<MongoDriver>(config);
    console.log('Database connected');
  }
  return orm;
};

export const getORM = (): MikroORM => {
  if (!orm) {
    throw new Error('Database not initialized. Call initDatabase first.');
  }
  return orm;
};

export const getEntityManager = () => {
  return getORM().em.fork();
};