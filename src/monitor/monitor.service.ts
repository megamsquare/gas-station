import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MonitoredWallet } from './entities/monitor.entity';
import { MoreThan, Repository } from 'typeorm';
import { AirdropService } from 'src/airdrop/airdrop.service';
import { Cron, CronExpression } from '@nestjs/schedule';
import { getPriceUsd } from 'src/utils/pricer';
import { ethers } from 'ethers';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from 'src/config/configuration';
import { walletOwnsNft } from 'src/utils/nft-checker';
import { AirdropLog } from 'src/airdrop/entities/airdrop.entity';

const NFT_CONTRACT = process.env.OPENWALLET_ORIGINS_ADDRESS ?? '0x...';

@Injectable()
export class MonitorService {
  private readonly logger = new Logger(MonitorService.name);

  // cooldown window (ms) between airdrops to same wallet
  private readonly COOLDOWN_MS =
    Number(process.env.AIRDROP_COOLDOWN_HOURS ?? 6) * 60 * 60 * 1000;
  // daily cap - max number of airdrops per wallet per 24h
  private readonly DAILY_CAP = Number(process.env.AIRDROP_DAILY_CAP ?? 3);

  constructor(
    private config: ConfigService<AppConfig>,
    @InjectRepository(MonitoredWallet)
    private walletsRepo: Repository<MonitoredWallet>,
    @InjectRepository(AirdropLog)
    private airdropLogRepo: Repository<AirdropLog>,
    private airdropService: AirdropService,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async hourlyCheck() {
    this.logger.log('Running hourly balance checks...');
    const wallets = await this.walletsRepo.find();

    for (const w of wallets) {
      const chainConfig =
        this.config.get<AppConfig['chains']>('chains')[w.chain];
      if (!chainConfig) {
        this.logger.warn(
          `No chain config for ${w.chain}; skipping wallet ${w.wallet}`,
        );
        continue;
      }

      const priceUsd = await getPriceUsd(chainConfig.coingeckoId);
      if (!priceUsd) {
        this.logger.warn(
          `Price lookup failed for ${chainConfig.coingeckoId}; skipping`,
        );
        continue;
      }

      const provider = new ethers.JsonRpcProvider(chainConfig.rpc, {
        chainId: chainConfig.chainId,
        name: w.chain,
      });

      const balanceWei = await provider.getBalance(w.wallet);
      const balanceNative = Number(ethers.formatEther(balanceWei));
      const balanceUsd = balanceNative * priceUsd;

      this.logger.log(
        `${w.wallet} on ${w.chain}: ${balanceNative} ${chainConfig.symbol} ≈ $${balanceUsd.toFixed(4)}`,
      );

      if (balanceUsd < w.thresholdUsd) {
        // Rate-limit checks using AirdropLog
        const now = Date.now();
        const oneDayAgo = new Date(now - 24 * 60 * 60 * 1000);
        const recent = await this.airdropLogRepo.find({
          where: {
            wallet: w.wallet,
            chain: w.chain,
            createdAt: MoreThan(oneDayAgo),
          },
          order: { createdAt: 'DESC' },
          take: 100,
        });

        // daily cap
        if (recent.length >= this.DAILY_CAP) {
          this.logger.warn(
            `Daily cap (${this.DAILY_CAP}) reached for ${w.wallet} on ${w.chain}`,
          );
          continue;
        }

        // cooldown
        const last = recent[0];
        if (last) {
          const lastTs = new Date(last.createdAt).getTime();
          if (now - lastTs < this.COOLDOWN_MS) {
            this.logger.warn(
              `Cooldown active for ${w.wallet} (last airdrop ${new Date(lastTs).toISOString()})`,
            );
            continue;
          }
        }

        // NFT ownership safety: ensure wallet still holds the NFT
        if (!NFT_CONTRACT) {
          this.logger.warn(
            'OPENWALLET_ORIGINS_ADDRESS not configured; skipping ownership check (safety recommended)',
          );
          // optionally proceed or skip - we skip for safety:
          continue;
        }

        const owns = await walletOwnsNft(
          this.config,
          w.chain,
          w.wallet,
          NFT_CONTRACT,
        );
        if (!owns) {
          this.logger.warn(
            `${w.wallet} does not hold NFT on ${w.chain}, skipping airdrop.`,
          );
          continue;
        }

        this.logger.log(`Triggering airdrop to ${w.wallet} on ${w.chain}`);
        await this.airdropService.sendAirdrop(
          w.wallet,
          w.chain,
          chainConfig.airdropAmountUsd,
        );
      }
    }
  }
}
