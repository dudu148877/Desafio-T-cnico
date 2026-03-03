import "reflect-metadata";
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Message {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  sender!: "user" | "bot";

  @Column()
  content!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({ nullable: true })
  summary?: string;

  @Column({ nullable: true })
  department?: string;
}
