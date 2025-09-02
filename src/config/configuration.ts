export interface ChainConfig {
  rpc: string;
  chainId: number;
  thresholdUsd: number;
  airdropAmountUsd: number;
  symbol: string;
  coingeckoId: string;
}

export interface AppConfig {
  port: number;
  monitoredWallets: string[];
  hotWalletPrivateKey: string;
  moralis: {
    apiKey: string;
    webhookSecret?: string;
  };
  chains: Record<string, ChainConfig>;
}

export default (): AppConfig => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  monitoredWallets: (
    process.env.MONITORED_WALLETS ??
    '0x71bdB70c657619b171665427Fd2e70c8b2C70efE'
  ).split(','),
  chains: {
    base: {
      rpc: process.env.BASE_RPC_URL ?? 'https://mainnet.base.org',
      chainId: Number(process.env.BASE_CHAIN_ID ?? 8453),
      // default threshold in USD for the simplified task:
      thresholdUsd: Number(process.env.BASE_THRESHOLD_USD ?? 10),
      airdropAmountUsd: Number(process.env.BASE_AIRDROP_USD ?? 0.1),
      symbol: 'ETH',
      coingeckoId: 'ethereum',
    },
    ethereum: {
      rpc:
        process.env.ETHEREUM_RPC_URL ??
        'https://eth-mainnet.alchemyapi.io/v2/your-key',
      chainId: 1,
      thresholdUsd: 20,
      airdropAmountUsd: 0.5,
      symbol: 'ETH',
      coingeckoId: 'ethereum',
    },
    polygon: {
      rpc: process.env.POLYGON_RPC_URL ?? 'https://polygon-rpc.com',
      chainId: 137,
      thresholdUsd: 5,
      airdropAmountUsd: 0.5,
      symbol: 'MATIC',
      coingeckoId: 'polygon-pos',
    },
  },
  hotWalletPrivateKey: process.env.HOT_WALLET_PRIVATE_KEY ?? '',
  moralis: {
    apiKey: process.env.MORALIS_API_KEY ?? '',
  },
});
