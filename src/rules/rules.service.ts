import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActionsService } from '../actions/actions.service';
import { evaluateRule } from '../modules/rule/rule.engine';
import { EventsGateway } from '../events/gateway/events.gateway';

@Injectable()
export class RulesService {
  constructor(
    private prisma: PrismaService,
    private actionsService: ActionsService,
    private gateway: EventsGateway
  ) { }

  async createRule(data: any) {
    const { wallet, token, name, condition, action } = data;

    const existing = await this.prisma.rule.findFirst({
      where: {
        wallet,
        token,
        name,
      },
    });

    if (existing) {
      return existing;
    }

    return this.prisma.rule.create({
      data: {
        wallet,
        token,
        name,
        condition,
        action,
        isActive: true,
      },
    });
  }

  async getRules() {
    return this.prisma.rule.findMany();
  }

  async getRulesByWallet(wallet: string) {
    return this.prisma.rule.findMany({
      where: { wallet, isActive: true },
    });
  }

  async processRules(event: any) {
    const rules = await this.prisma.rule.findMany({
      where: {
        token: event.token,
        isActive: true,
      },
    });

    for (const rule of rules) {
      const isValid = evaluateRule(rule.condition, event);

      if (isValid) {
        await this.actionsService.execute(rule.action, event, rule.wallet);

        // 📡 realtime UI
        this.gateway.emitRuleTrigger({
          ruleId: rule.id,
          wallet: rule.wallet,
          token: event.token,
          event,
        });

        // 📝 log
        await this.prisma.log.create({
          data: {
            ruleId: rule.id,
            wallet: rule.wallet,
            token: event.token,
            status: 'triggered',
            message: `Triggered on ${event.token}`,
          },
        });
      }
    }
  }

  async updateRule(id: number, data: any) {
    return this.prisma.rule.update({
      where: { id },
      data,
    });
  }

  async deleteRule(id: number) {
    return this.prisma.rule.delete({
      where: { id },
    });
  }
}