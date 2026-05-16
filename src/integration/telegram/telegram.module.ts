import { Module } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { TelegramProcessor } from './telegram.processor';
import { TelegramPoller } from 'src/jobs/telegram.poller';
import { PrismaModule } from 'src/prisma/prisma.module';


@Module({
    imports: [PrismaModule],
    controllers: [],
    providers: [
        TelegramService,
        TelegramProcessor,
        TelegramPoller,
    ],
    exports: [TelegramService, TelegramProcessor],
})
export class TelegramModule { }