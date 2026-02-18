// src/entities/BlacklistedToken.entity.ts
import { Entity, Property, Index } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

@Entity()
@Index({ properties: ['expiresAt'] })
export class BlacklistedToken {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property({ unique: true })
  token!: string;

  @Property()
  expiresAt!: Date;

  @Property()
  createdAt: Date = new Date();
}