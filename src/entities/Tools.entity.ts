// src/entities/Tools.entity.ts
import { Entity, Property, OneToMany, Collection, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProfilTeamTools } from './ProfilTeamTools.entity';
import { ProjectTools } from './ProjectTools.entity';

@Entity()
export class Tools {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  title!: string;

  @Property({ nullable: true })
  image?: string;

  @Property({ nullable: true })
  url?: string;

  @OneToMany(() => ProfilTeamTools, (pt) => pt.tools)
  teamTools = new Collection<ProfilTeamTools>(this);

  @OneToMany(() => ProjectTools, (pt) => pt.tools)
  projectTools = new Collection<ProjectTools>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}