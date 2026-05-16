import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from '@nestjs/config';
import { RulesModule } from './rules/rules.module';
import { EventsModule } from './events/events.module';
import { ActionsModule } from './actions/actions.module';
import { LogsModule } from './logs/logs.module';
import { PrismaModule } from './prisma/prisma.module';
import { BagsModule } from './integration/bags/bags.module';
import { EventPoller } from './jobs/event.poller';
import { DashboardModule } from './dashboard/dashboard.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TelegramModule } from './integration/telegram/telegram.module';
import { MarketService } from './markets/markets.service';
import { MarketsModule } from './markets/markets.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    RulesModule,
    DashboardModule,
    EventsModule,
    ActionsModule,
    LogsModule,
    PrismaModule,
    BagsModule,
    UsersModule,
    AuthModule,
    TelegramModule,
    MarketsModule,
  ],
  controllers: [],
  providers: [EventPoller],
})
export class AppModule { }