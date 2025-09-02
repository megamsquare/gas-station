import { Module } from '@nestjs/common';
import { MonitorService } from './monitor.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AirdropModule } from 'src/airdrop/airdrop.module';
import { MonitoredWallet } from './entities/monitor.entity';
import { AirdropLog } from 'src/airdrop/entities/airdrop.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([MonitoredWallet, AirdropLog]),
    AirdropModule,
  ],
  controllers: [],
  providers: [MonitorService],
})
export class MonitorModule {}
