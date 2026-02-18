// src/entities/ProjectTools.entity.ts
import { Entity, Property, ManyToOne, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { Tools } from './Tools.entity';
import { Project } from './Project.entity';

@Entity()
export class ProjectTools {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @ManyToOne(() => Tools)
  tools!: Rel<Tools>;

  @ManyToOne(() => Project)
  project!: Rel<Project>;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  constructor(tools: Tools, project: Project) {
    this.tools = tools;
    this.project = project;
  }
}