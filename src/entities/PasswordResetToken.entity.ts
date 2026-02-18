// src/entities/PasswordResetToken.entity.ts
import { Entity, Property, ManyToOne, Rel } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';
import { UserTeam } from './UserTeam.entity';

@Entity()
export class PasswordResetToken {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @ManyToOne(() => UserTeam)
  user!: Rel<UserTeam>;

  @Property()
  otp!: string;

  @Property()
  expiredAt!: Date;
}