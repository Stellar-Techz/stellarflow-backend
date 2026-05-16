import { Controller, Get, Post, Body, Query, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('nonce')
  async getNonce(@Query('wallet') wallet: string) {
    if (!wallet) {
      throw new BadRequestException('Wallet address is required');
    }
    const nonce = await this.authService.generateNonce(wallet);
    return { nonce };
  }

  @Post('verify')
  async verify(@Body() body: { wallet: string; signature: string }) {
    const { wallet, signature } = body;
    if (!wallet || !signature) {
      throw new BadRequestException('Wallet and signature are required');
    }
    return this.authService.verifySignature(wallet, signature);
  }
}
