// src/entities/Roles.entity.ts
import { Entity, Property, OneToMany, Collection, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProfilTeamRoles } from './ProfilTeamRoles.entity';

@Entity()
export class Roles {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  title!: string;

  @OneToMany(() => ProfilTeamRoles, (ptr) => ptr.role)
  teamRoles = new Collection<ProfilTeamRoles>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}