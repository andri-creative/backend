// src/repositories/BaseRepository.ts
import { EntityRepository, EntityManager, EntityData } from '@mikro-orm/core';
import { getEntityManager } from '../config/database';

export class BaseRepository<T extends object> {
  protected em: EntityManager;
  protected repository: EntityRepository<T>;

  constructor(entityClass: new () => T) {
    this.em = getEntityManager();
    this.repository = this.em.getRepository(entityClass);
  }

  async create(data: EntityData<T>): Promise<T> {
    const entity = this.repository.create(data as any);
    await this.em.persistAndFlush(entity);
    return entity;
  }

  async findById(id: string): Promise<T | null> {
    return this.repository.findOne({ id } as any);
  }

  async findAll(): Promise<T[]> {
    return this.repository.findAll();
  }

  async update(id: string, data: EntityData<T>): Promise<T | null> {
    const entity = await this.findById(id);
    if (!entity) return null;
    
    this.repository.assign(entity, data as any);
    await this.em.flush();
    return entity;
  }

  async delete(id: string): Promise<boolean> {
    const entity = await this.findById(id);
    if (!entity) return false;
    
    await this.em.removeAndFlush(entity);
    return true;
  }
}