import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('contacts')
export class Contact {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column('text', { nullable: true })
  message: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  equipmentId: string;

  @Column({ nullable: true })
  equipmentName: string;

  @Column({ default: 'pending' })
  status: string; // 'pending', 'contacted', 'resolved'

  @CreateDateColumn()
  createdAt: Date;
}