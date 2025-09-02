import { IsArray, IsOptional, IsString } from 'class-validator';

export class MoralisRecordDto {
  @IsString()
  @IsOptional()
  to_address?: string;

  @IsString()
  @IsOptional()
  token_id?: string;
}

export class MoralisWebhookDto {
  @IsArray()
  records: MoralisRecordDto[];
}
