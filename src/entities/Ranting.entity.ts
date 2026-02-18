// src/entities/Ranting.entity.ts
import { Entity, Property } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

@Entity()
export class Ranting {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  label!: string;

  @Property()
  rating!: number;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}