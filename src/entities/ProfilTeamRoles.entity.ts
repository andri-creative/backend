// src/entities/ProfilTeamRoles.entity.ts
import { Entity, Property, ManyToOne, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProfilTeam } from './ProfilTeam.entity';
import { Roles } from './Roles.entity';

@Entity()
export class ProfilTeamRoles {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @ManyToOne(() => ProfilTeam)
  profilTeam!: Rel<ProfilTeam>;

  @ManyToOne(() => Roles)
  role!: Rel<Roles>;

  constructor(profilTeam: ProfilTeam, role: Roles) {
    this.profilTeam = profilTeam;
    this.role = role;
  }
}