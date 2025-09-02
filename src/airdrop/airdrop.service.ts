import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from 'src/config/configuration';
import { InjectRepository } from '@nestjs/typeorm';
import { AirdropLog } from './entities/airdrop.entity';
import { Repository } from 'typeorm';
import { ethers } from 'ethers';
import { getPriceUsd } from 'src/utils/pricer';

@Injectable()
export class AirdropService {
  private readonly logger = new Logger(AirdropService.name);

  constructor(
    private config: ConfigService<AppConfig>,
    @InjectRepository(AirdropLog) private airdropRepo: Repository<AirdropLog>,
  ) {}

  async sendAirdrop(wallet: string, chainKey: string, amountUsd: number) {
    const chain = this.getChainConfig(chainKey);

    const privateKey = this.config.get<AppConfig['hotWalletPrivateKey']>(
      'hotWalletPrivateKey',
    );
    if (!privateKey) throw new Error('HOT_WALLET_PRIVATE_KEY is not set');

    const provider = new ethers.JsonRpcProvider(chain.rpc, {
      name: chainKey,
      chainId: chain.chainId,
    });

    const signer = new ethers.Wallet(privateKey, provider);

    // get current USD price for this chain’s native token
    const price = await getPriceUsd(chain.coingeckoId);
    if (!price)
      throw new Error(`Failed to fetch price for ${chain.coingeckoId}`);

    const usdAmount = amountUsd ?? chain.airdropAmountUsd;
    const amountNative = Number(usdAmount) / Number(price);
    const amountNativeStr = amountNative.toFixed(18);

    const value = ethers.parseEther(amountNativeStr);

    this.logger.log(
      `Sending ${usdAmount} USD = ${amountNativeStr} ETH to ${wallet} on ${chainKey}`,
    );

    const tx = await signer.sendTransaction({ to: wallet, value });
    await tx.wait(1);

    const log = this.airdropRepo.create({
      wallet,
      chain: chainKey,
      txHash: tx.hash,
      amountNative: amountNativeStr,
    });

    await this.airdropRepo.save(log);

    return { txHash: tx.hash, amountNative: amountNativeStr };
  }

  // For this case we can imlement AWS Secrets Manager support here
  // Instead of passing chain key, we will get it from the saved ARN, get the secret value command and output it for use
  //This can be consider as a side test for the assessment purpose
  private getChainConfig(chainKey: string) {
    const chains = this.config.get<AppConfig['chains']>('chains');
    const chain = chains?.[chainKey];
    if (!chain) {
      throw new Error(`Unsupported chain: ${chainKey}`);
    }
    return chain;
  }
}
