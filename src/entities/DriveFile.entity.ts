// src/entities/DriveFile.entity.ts
import { Entity, Property } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

@Entity()
export class DriveFile {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  fileName!: string;

  @Property({ unique: true })
  fileId!: string;

  @Property()
  webViewLink!: string;

  @Property({ nullable: true })
  downloadUrl?: string;

  @Property({ nullable: true })
  mimeType?: string;

  @Property({ nullable: true })
  size?: number;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}