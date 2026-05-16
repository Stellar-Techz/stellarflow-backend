import { IsString, IsObject, IsOptional } from 'class-validator';

export class CreateRuleDto {
  @IsString()
  wallet: string;

  @IsString()
  token: string;

  @IsString()
  name: string;

  @IsObject()
  condition: Record<string, any>;

  @IsObject()
  action: Record<string, any>;

  @IsOptional()
  isActive?: boolean;
}