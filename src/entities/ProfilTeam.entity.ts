// src/entities/ProfilTeam.entity.ts
import { Entity, Property, OneToOne, OneToMany, Collection, Rel, PrimaryKey, SerializedPrimaryKey } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { UserTeam } from './UserTeam.entity';
import { ProfilTeamRoles } from './ProfilTeamRoles.entity';
import { ProfilTeamTools } from './ProfilTeamTools.entity';

@Entity()
export class ProfilTeam {
  @PrimaryKey()
  _id: ObjectId = new ObjectId();

  @SerializedPrimaryKey()
  id!: string;

  @Property({ nullable: true })
  foto?: string;

  @Property({ nullable: true, type: 'text' })
  bio?: string;

  @Property({ nullable: true })
  tahun?: number;

  @Property({ nullable: true })
  locationEdikasi?: string;

  @Property({ nullable: true })
  phone?: string;

  @Property({ nullable: true })
  lokasiUser?: string;

  @Property({ nullable: true })
  degree?: string;

  @OneToOne(() => UserTeam, { inversedBy: 'profile' })
  userTeam!: Rel<UserTeam>;

  @OneToMany(() => ProfilTeamRoles, (role) => role.profilTeam)
  roles = new Collection<ProfilTeamRoles>(this);

  @OneToMany(() => ProfilTeamTools, (tool) => tool.profilTeam)
  tools = new Collection<ProfilTeamTools>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}