// src/entities/Achievement.entity.ts
import { Entity, Property, Enum } from '@mikro-orm/core';
import { ObjectId } from '@mikro-orm/mongodb';

export enum Category {
  SERTIFIKAT = 'sertifikat',
  PENGHARGAAN = 'penghargaan',
  LAINNYA = 'lainnya'
}

export enum Level {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

export enum UploadStatus {
  NO_FILE = 'no_file',
  UPLOADING = 'uploading',
  COMPLETED = 'completed',
  FAILED = 'failed'
}

@Entity()
export class Achievement {
  @Property()
  _id: ObjectId = new ObjectId();

  @Property()
  id!: string;

  @Property()
  title!: string;

  @Property({ default: '' })
  src: string = '';

  @Property()
  issuer!: string;

  @Property()
  label!: string;

  @Property()
  issueDate!: string;

  @Property({ type: 'text' })
  description!: string;

  @Enum(() => Category)
  category!: Category;

  @Enum(() => Level)
  level!: Level;

  @Property()
  tags: string[] = [];

  @Property({ nullable: true })
  dropboxPath?: string;

  @Property({ nullable: true })
  dropboxId?: string;

  @Property({ default: false })
  status: boolean = false;

  @Property({ default: false })
  pinned: boolean = false;

  @Enum(() => UploadStatus)
  uploadStatus: UploadStatus = UploadStatus.NO_FILE;

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}