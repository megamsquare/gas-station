import { Module } from '@nestjs/common';
import configuration, { AppConfig } from './config/configuration';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AirdropModule } from './airdrop/airdrop.module';
import { MonitorModule } from './monitor/monitor.module';
import { AdminModule } from './admin/admin.module';
import { WebhookModule } from './webhook/webhook.module';

@Module({
  imports: [
    ConfigModule.forRoot<AppConfig>({ load: [configuration], isGlobal: true }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'gas-station.sqlite',
      entities: [__dirname + '/**/*.entity{.ts, .js'],
      synchronize: true,
    }),
    AirdropModule,
    MonitorModule,
    AdminModule,
    WebhookModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
