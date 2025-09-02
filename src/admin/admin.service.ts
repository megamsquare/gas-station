import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MonitoredWallet } from 'src/monitor/entities/monitor.entity';
import { Repository } from 'typeorm';
import { CreateWalletDto } from './dto/wallets.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(MonitoredWallet)
    private wallets: Repository<MonitoredWallet>,
  ) {}

  async listWallets(): Promise<MonitoredWallet[]> {
    return this.wallets.find();
  }

  async addWallet(createWalletDto: CreateWalletDto) {
    const { wallet, chain, thresholdUsd } = createWalletDto;
    const w = this.wallets.create({ wallet, chain, thresholdUsd });
    return this.wallets.save(w);
  }

  async deleteWallet(id: number) {
    return this.wallets.delete(id);
  }
}
