import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class MonitoredWallet {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  wallet: string;

  @Column({ default: 'base' })
  chain: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 10 })
  thresholdUsd: number;
}
