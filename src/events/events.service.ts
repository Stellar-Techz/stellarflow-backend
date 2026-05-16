import { Injectable } from '@nestjs/common';
import { RulesService } from '../rules/rules.service';
import { EventsGateway } from './gateway/events.gateway';
import { MarketService } from '../markets/markets.service';

@Injectable()
export class EventsService {
    constructor(
        private rulesService: RulesService,
        private gateway: EventsGateway,
        private marketService: MarketService,
    ) { }

    private lastPrices = new Map<string, number>();

    async checkToken(tokenId: string) {
        const data = await this.marketService.getTokenData(tokenId);

        if (!data) return;

        const previousPrice = this.lastPrices.get(tokenId) || data.price;

        const priceChange =
            previousPrice > 0
                ? ((data.price - previousPrice) / previousPrice) * 100
                : 0;

        this.lastPrices.set(tokenId, data.price);

        // 🧠 simulate event
        const event: any = {
            type: 'market_update',
            token: tokenId,

            price: data.price,

            volume: data.volume24h,

            liquidity: data.liquidity,

            priceChange,

            buys: data.buys24h,
            sells: data.sells24h,

            side: priceChange >= 0 ? 'buy' : 'sell',

            amount: data.volume24h,

            isWhale: data.volume24h > 100000,

            timestamp: Date.now(),
        };

        console.log('📊 Market Event:', event);

        // 📡 realtime
        this.gateway.emitEvent(event);

        // ⚙️ rules
        await this.rulesService.processRules(event);
    }


}