import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class TestTelegramDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsString()
  @IsOptional()
  chatId?: string;
}
