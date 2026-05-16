import { Module } from '@nestjs/common';
import { RulesService } from './rules.service';
import { RulesController } from '../rules/rules.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { ActionsModule } from '../actions/actions.module';
import { EventsGateway } from 'src/events/gateway/events.gateway';

@Module({
  imports: [PrismaModule, ActionsModule],
  providers: [RulesService, EventsGateway],
  controllers: [RulesController],
  exports: [RulesService, EventsGateway]
})
export class RulesModule { }
