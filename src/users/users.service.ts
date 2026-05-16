import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async upsertUser(wallet: string) {
    return this.prisma.user.upsert({
      where: { wallet },
      update: {},
      create: { wallet },
    });
  }

  async getUserByWallet(wallet: string) {
    return this.prisma.user.findUnique({
      where: { wallet },
    });
  }

  async updateNonce(wallet: string, nonce: string | null) {
    return this.prisma.user.upsert({
      where: { wallet },
      update: { nonce },
      create: { wallet, nonce },
    });
  }

  async linkTelegram(wallet: string, chatId: string) {
    return this.prisma.user.upsert({
      where: { wallet },
      update: { chatId },
      create: { wallet, chatId },
    });
  }
}
