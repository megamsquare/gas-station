import { Controller, Post, Body } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { MoralisWebhookDto } from './dto/moralis-webhook.dto';

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post()
  async handleWebhook(@Body() dto: MoralisWebhookDto) {
    return this.webhookService.handleMoralisWebhook(dto);
  }
}
