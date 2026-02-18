// src/entities/UserAdmin.entity.ts
import { Entity, Property, OneToOne, Rel, PrimaryKey, SerializedPrimaryKey } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProfilAdmin } from './ProfilAdmin.entity';

@Entity()
export class UserAdmin {
  @PrimaryKey()
  _id: ObjectId = new ObjectId();

  @SerializedPrimaryKey()
  id!: string;

  @Property({ unique: true })
  email!: string;

  @Property()
  password!: string;

  @Property()
  username!: string;

  @OneToOne(() => ProfilAdmin, (profil) => profil.userAdmin, { nullable: true })
  profile?: Rel<ProfilAdmin>;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}