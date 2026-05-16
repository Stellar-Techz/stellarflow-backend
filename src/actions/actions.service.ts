import { Injectable } from '@nestjs/common';
import { TelegramService } from '../integration/telegram/telegram.service';
import { AiService } from '../modules/ai/ai.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActionsService {
  constructor(
    private telegramService: TelegramService,
    private aiService: AiService,
    private prisma: PrismaService,
  ) { }

  async execute(actions: any, event?: any, wallet?: string) {
    // normalize to array
    const actionList = Array.isArray(actions) ? actions : [actions];

    // 🤖 run AI ONCE
    let aiInsight = 'No AI insight available';
    if (event) {
      aiInsight = await this.aiService.analyzeEvent(event);
    }

    const notificationPromises: Promise<void>[] = [];

    for (const action of actionList) {
      let message = '';

      // 📩 ALERT
      if (action.type === 'alert') {
        message = `
🚨 Market Alert

Token: ${event?.token}
Type: ${event?.side?.toUpperCase() || 'N/A'}
Amount: ${event?.amount || 0}
🐋 Whale: ${event?.isWhale ? 'YES' : 'NO'}
Price: $${event?.price || 0}
Change: ${event?.priceChange?.toFixed(2)}%
Buys: ${event?.buys || 0}
Sells: ${event?.sells || 0}
Liquidity: $${event?.liquidity || 0}
Volume: $${event?.volume || 0}
Timestamp: ${new Date(event?.timestamp || 0).toISOString()}


🤖 AI Insight:
${aiInsight}
      `;
      }

      // 💸 SELL
      if (action.type === 'sell') {
        console.log(`Selling ${action.percentage}%`);

        message = `
💸 Auto Sell Triggered

Token: ${event?.token}
Sold: ${action.percentage || 0}%

🤖 AI Insight:
${aiInsight}
      `;
      }

      if (message) {
        // 🌍 Global alert
        notificationPromises.push(this.telegramService.sendMessage(message));

        // 👤 User-specific alert
        if (wallet) {
          const user = await this.prisma.user.findUnique({
            where: { wallet },
          });

          if (user?.chatId) {
            notificationPromises.push(this.telegramService.sendMessage(message, user.chatId));
          }
        }
      }
    }

    if (notificationPromises.length > 0) {
      await Promise.allSettled(notificationPromises);
    }
  }
}