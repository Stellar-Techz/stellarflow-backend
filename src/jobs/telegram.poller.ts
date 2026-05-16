import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { TelegramProcessor } from 'src/integration/telegram/telegram.processor';

@Injectable()
export class TelegramPoller {
    constructor(private processor: TelegramProcessor) { }

    @Cron('*/5 * * * * *') // every 5 seconds
    async handleCron() {
        await this.processor.processUpdates();
    }
}