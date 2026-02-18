// src/entities/ProfilAdmin.entity.ts
import { Entity, Property, OneToOne, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { UserAdmin } from './UserAdmin.entity';

@Entity()
export class ProfilAdmin {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  name!: string;

  @Property({ nullable: true })
  phone?: string;

  @Property({ nullable: true, type: 'text' })
  bio?: string;

  @Property({ nullable: true })
  greeting?: string;

  @Property({ nullable: true })
  location?: string;

  @Property({ nullable: true })
  workyType?: string;

  @Property({ nullable: true })
  title?: string;

  @Property({ nullable: true })
  icons?: string;

  @OneToOne(() => UserAdmin, { inversedBy: 'profile' })
  userAdmin!: Rel<UserAdmin>;

  @Property({ nullable: true })
  profilTeamId?: string;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}