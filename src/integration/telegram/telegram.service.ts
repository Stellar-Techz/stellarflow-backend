import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class TelegramService {
    private readonly logger = new Logger(TelegramService.name);
    private readonly token: string | undefined;
    private readonly defaultChatId: string | undefined;
    private readonly botName: string | undefined;

    constructor(private configService: ConfigService) {
        this.token = this.configService.get<string>('TELEGRAM_BOT_TOKEN');
        this.defaultChatId = this.configService.get<string>('TELEGRAM_CHAT_ID');
        this.botName = this.configService.get<string>('TELEGRAM_BOT_NAME')
    }


    async getUpdates() {
        if (!this.token) {
            this.logger.error('❌ TELEGRAM_BOT_TOKEN missing');
            return [];
        }

        const url = `https://api.telegram.org/bot${this.token}/getUpdates`;

        try {
            const res = await axios.get(url);
            return res.data.result;
        } catch (error) {
            this.logger.error('Error fetching updates');
            return [];
        }
    }
    async sendMessage(message: string, chatId?: string) {
        if (!this.token) {
            this.logger.error('❌ TELEGRAM_BOT_TOKEN is missing');
            return;
        }

        const url = `https://api.telegram.org/bot${this.token}/sendMessage`;

        try {
            await axios.post(url, {
                chat_id: chatId || this.defaultChatId,
                text: message,
                parse_mode: 'Markdown', // 🔥 better formatting
            });
        } catch (error) {
            this.logger.error(
                'Telegram error: ' + (JSON.stringify(error.response?.data) || error.message),
            );
        }
    }
}