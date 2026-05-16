import { IsString } from "class-validator";
export class ConnectWalletDto {
  @IsString()
  wallet: string;
}
