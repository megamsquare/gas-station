import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MonitoredWallet } from 'src/monitor/entities/monitor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MonitoredWallet])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
