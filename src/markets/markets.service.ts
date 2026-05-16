import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class MarketService {
    private readonly logger = new Logger(MarketService.name);

    async getTokenData(token: string) {
        try {
            const url = `https://api.dexscreener.com/latest/dex/tokens/${token}`;

            const response = await axios.get(url);

            const pair = response.data.pairs?.[0];

            if (!pair) {
                this.logger.warn(`No pair found for ${token}`);
                return null;
            }

            return {
                token,
                price: Number(pair.priceUsd || 0),
                volume24h: Number(pair.volume?.h24 || 0),
                liquidity: Number(pair.liquidity?.usd || 0),
                priceChange24h: Number(pair.priceChange?.h24 || 0),
                buys24h: pair.txns?.h24?.buys || 0,
                sells24h: pair.txns?.h24?.sells || 0,
            };
        } catch (error) {
            this.logger.error(`Dexscreener error: ${error.message}`);
            return null;
        }
    }
}