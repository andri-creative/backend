// src/entities/Experience.entity.ts
import { Entity, Property } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

@Entity()
export class Experience {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  companyLogo!: string;

  @Property()
  title!: string;

  @Property()
  company!: string;

  @Property()
  location!: string;

  @Property()
  period!: string;

  @Property()
  duration!: string;

  @Property()
  type!: string;

  @Property()
  mode!: string;

  @Property()
  responsibilities: string[] = [];
}