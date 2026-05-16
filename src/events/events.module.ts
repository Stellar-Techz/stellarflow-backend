import { Module } from '@nestjs/common';
import { EventsService } from './events.service';
import { RulesModule } from '../rules/rules.module';
import { BagsModule } from '../integration/bags/bags.module';
import { EventsGateway } from './gateway/events.gateway';
import { EventsController } from './events.controller';
import { MarketsModule } from 'src/markets/markets.module';

@Module({
  imports: [RulesModule, BagsModule, MarketsModule],
  controllers: [EventsController],
  providers: [EventsService, EventsGateway],
  exports: [EventsService, EventsGateway],
})
export class EventsModule { }