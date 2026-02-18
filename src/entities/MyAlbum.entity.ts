// src/entities/MyAlbum.entity.ts
import { Entity, Property } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

@Entity()
export class MyAlbum {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  title!: string;

  @Property({ nullable: true })
  width?: number;

  @Property({ nullable: true })
  height?: number;

  @Property()
  url!: string;

  @Property()
  publicId!: string;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}