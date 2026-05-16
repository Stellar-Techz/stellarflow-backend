import { Controller, Get, Post, Body, Param, NotFoundException, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { ConnectWalletDto } from './dtos/connect-wallet.dto';
import { LinkTelegramDto } from './dtos/link-telegram.dto';
// import { AuthGuard } from '@nestjs/passport';

// @UseGuards(AuthGuard('jwt'))
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post('connect-wallet')
  async connectWallet(@Body() connectWalletDto: ConnectWalletDto) {
    return this.usersService.upsertUser(connectWalletDto.wallet);
  }

  @Get(':wallet')
  async getProfile(@Param('wallet') wallet: string) {
    const user = await this.usersService.getUserByWallet(wallet);
    if (!user) {
      throw new NotFoundException(`User with wallet ${wallet} not found`);
    }
    return user;
  }

  @Post('link-telegram')
  async linkTelegram(@Body() linkTelegramDto: LinkTelegramDto) {
    return this.usersService.linkTelegram(linkTelegramDto.wallet, linkTelegramDto.chatId);
  }
}
