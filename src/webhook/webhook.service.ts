import { Injectable, Logger } from '@nestjs/common';
import { MoralisWebhookDto } from './dto/moralis-webhook.dto';
import { AirdropService } from 'src/airdrop/airdrop.service';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(private readonly airdropService: AirdropService) {}

  async handleMoralisWebhook(moralisWebhookDto: MoralisWebhookDto) {
    for (const record of moralisWebhookDto.records ?? []) {
      const to = record.to_address;
      if (to) {
        this.logger.log(`NFT transfer detected → Airdropping to ${to}`);
        // TODO: dynamic chain mapping
        await this.airdropService.sendAirdrop(to, 'base', 0.1);
      }
    }
    return { ok: true };
  }
}
