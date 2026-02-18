// src/entities/UserTeam.entity.ts
import { Entity, Property, OneToOne, OneToMany, Collection, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { ProfilTeam } from './ProfilTeam.entity';
import { PasswordResetToken } from './PasswordResetToken.entity';

@Entity()
export class UserTeam {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property({ nullable: true })
  name?: string;

  @Property({ unique: true })
  email!: string;

  @Property()
  password!: string;

  @Property({ nullable: true })
  otp?: string;

  @Property({ default: false })
  isActive: boolean = false;

  @OneToOne(() => ProfilTeam, (profil) => profil.userTeam, { nullable: true })
  profile?: Rel<ProfilTeam>;

  @OneToMany(() => PasswordResetToken, (token) => token.user)
  passwordResetTokens = new Collection<PasswordResetToken>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}