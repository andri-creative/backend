// src/entities/ProfilTeamTools.entity.ts
import { Entity, Property, ManyToOne, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProfilTeam } from './ProfilTeam.entity';
import { Tools } from './Tools.entity';

@Entity()
export class ProfilTeamTools {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @ManyToOne(() => ProfilTeam)
  profilTeam!: Rel<ProfilTeam>;

  @ManyToOne(() => Tools)
  tools!: Rel<Tools>;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  constructor(profilTeam: ProfilTeam, tools: Tools) {
    this.profilTeam = profilTeam;
    this.tools = tools;
  }
}