import {
  IsEthereumAddress,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateWalletDto {
  @IsEthereumAddress()
  wallet: string;

  @IsOptional()
  @IsString()
  chain?: string = 'base';

  @IsOptional()
  @IsNumber()
  thresholdUsd?: number = 10;
}
