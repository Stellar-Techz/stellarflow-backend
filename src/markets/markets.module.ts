import { Module } from "@nestjs/common";
import { MarketService } from "./markets.service";

@Module({
    providers: [MarketService],
    exports: [MarketService],
})
export class MarketsModule { }