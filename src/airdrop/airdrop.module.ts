import { Module } from '@nestjs/common';
import { AirdropService } from './airdrop.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AirdropLog } from './entities/airdrop.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AirdropLog])],
  controllers: [],
  providers: [AirdropService],
  exports: [AirdropService],
})
export class AirdropModule {}
