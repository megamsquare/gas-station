import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class AirdropLog {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  wallet: string;

  @Column()
  chain: string;

  @Column()
  txHash: string;

  @Column()
  amountNative: string;

  @CreateDateColumn()
  createdAt: Date;
}
