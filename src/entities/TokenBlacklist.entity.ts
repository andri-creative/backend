// src/entities/TokenBlacklist.entity.ts
import { Entity, Property } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

@Entity()
export class TokenBlacklist {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property({ unique: true })
  token!: string;

  @Property()
  createdAt: Date = new Date();
}