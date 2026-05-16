import { IsString } from 'class-validator';

export class LinkTelegramDto {
  @IsString()
  wallet: string;

  @IsString()
  chatId: string;
}