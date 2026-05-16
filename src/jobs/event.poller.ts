import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { EventsService } from '../events/events.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EventPoller {
    constructor(
        private eventsService: EventsService,
        private prisma: PrismaService,
    ) { }

    @Cron('*/10 * * * * *')
    async handleCron() {
        console.log('⏱️ Checking tokens...');

        const rules = await this.prisma.rule.findMany({
            where: { isActive: true },
            select: { token: true },
        });

        const tokens = [...new Set(rules.map(r => r.token))];
        console.log('Tokens to check:', tokens);

        for (const token of tokens) {
            try {
                await this.eventsService.checkToken(token);
            } catch (err) {
                console.error(`Error processing token ${token}`, err.message);
            }
        }
    }
}