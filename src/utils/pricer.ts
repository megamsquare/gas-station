export async function getPriceUsd(coingeckoId: string): Promise<number | null> {
  try {
    // CoinGecko: get ethereum price in USD
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd',
    );
    const data = await res.json();
    return data?.[coingeckoId]?.usd ?? null;
  } catch (err) {
    console.error('price fetch error', err);
    return null;
  }
}
