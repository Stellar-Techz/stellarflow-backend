import { Injectable } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TelegramProcessor {
    constructor(
        private telegramService: TelegramService,
        private prisma: PrismaService,
    ) { }

    async processUpdates() {
        const updates = await this.telegramService.getUpdates();

        for (const update of updates) {
            const message = update.message;

            if (!message || !message.text) continue;

            // expecting: /start WALLET
            if (message.text.startsWith('/start')) {
                const parts = message.text.split(' ');
                const wallet = parts[1];
                const chatId = message.chat.id.toString();

                if (!wallet) continue;

                // 🔗 link wallet → chatId
                await this.prisma.user.updateMany({
                    where: { wallet },
                    data: { chatId },
                });

                // ✅ confirmation message
                await this.telegramService.sendMessage(
                    '✅ Telegram connected successfully!',
                    chatId,
                );
            }
        }
    }
}