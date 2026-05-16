import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DashboardOverviewResponseDto, DashboardStatsResponseDto } from './dtos/dashboard.dto';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    // 📊 Stats
    async getStats(wallet: string): Promise<DashboardStatsResponseDto> {
        const activeRules = await this.prisma.rule.count({
            where: { wallet, isActive: true },
        });

        const tokens = await this.prisma.rule.findMany({
            where: { wallet },
            select: { token: true },
        });

        const uniqueTokens = [...new Set(tokens.map(t => t.token))];

        const triggersToday = await this.prisma.log.count({
            where: {
                wallet,
                createdAt: {
                    gte: new Date(new Date().setHours(0, 0, 0, 0)),
                },
            },
        });

        return {
            activeRules,
            tokensMonitored: uniqueTokens.length,
            triggersToday,
        };
    }

    // 📈 Overview (recent activity)
    async getOverview(wallet: string): Promise<DashboardOverviewResponseDto> {
        const recentLogs = await this.prisma.log.findMany({
            where: { wallet },
            orderBy: { createdAt: 'desc' },
            take: 10,
        });

        const rules = await this.prisma.rule.findMany({
            where: { wallet },
            orderBy: { createdAt: 'desc' },
        });

        return {
            recentLogs,
            rules,
        };
    }
}