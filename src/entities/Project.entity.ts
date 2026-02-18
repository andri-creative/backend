// src/entities/Project.entity.ts
import { Entity, Property, OneToMany, Collection } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProjectTools } from './ProjectTools.entity';

@Entity()
export class Project {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  title!: string;

  @Property({ nullable: true, type: 'text' })
  description?: string;

  @Property({ nullable: true })
  image?: string;

  @Property({ default: false })
  status: boolean = false;

  @Property()
  techStack: string[] = [];

  @Property({ nullable: true })
  role?: string;

  @Property({ nullable: true })
  demoUrl?: string;

  @Property({ nullable: true })
  repoUrl?: string;

  @Property()
  features: string[] = [];

  @Property({ default: false })
  pinned: boolean = false;

  @OneToMany(() => ProjectTools, (pt) => pt.project)
  tools = new Collection<ProjectTools>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}