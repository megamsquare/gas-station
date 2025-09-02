import { ConfigService } from '@nestjs/config';
import { AppConfig } from 'src/config/configuration';

export async function walletOwnsNft(
  config: ConfigService<AppConfig>,
  chain: string,
  wallet: string,
  nftAddress: string,
): Promise<boolean> {
  const apiKey = config.get<AppConfig['moralis']>('moralis').apiKey;
  const chainConfig = config.get<AppConfig['chains']>(`chains`)[chain];
  if (!chainConfig) return false;

  const url = `https://deep-index.moralis.io/api/v2.2/${wallet}/nft/${nftAddress}?chain=${chainConfig.chainId}`;

  const res = await fetch(url, {
    headers: {
      'X-API-Key': apiKey,
    },
  });

  if (!res.ok) {
    console.error('Moralis NFT ownership check failed:', await res.text());
    return false;
  }

  const data = await res.json();
  return (data?.result?.length ?? 0) > 0;
}
