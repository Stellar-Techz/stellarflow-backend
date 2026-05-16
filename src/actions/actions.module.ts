import { Module } from '@nestjs/common';
import { ActionsService } from './actions.service';
import { AiModule } from '../modules/ai/ai.module';
import { TelegramModule } from '../integration/telegram/telegram.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [TelegramModule, AiModule, PrismaModule],
  providers: [ActionsService],
  exports: [ActionsService],
})
export class ActionsModule { }
