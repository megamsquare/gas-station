import { ethers } from 'ethers';

const mnemonic =
  'edge wise trap ethics dutch slush require solve aunt win gallery stereo';

async function main() {
  const wallet = ethers.HDNodeWallet.fromPhrase(mnemonic);
  console.log('Derived address:', wallet.address);
  console.log('Private key:', wallet.privateKey);
}

main();
