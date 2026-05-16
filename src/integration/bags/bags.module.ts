import { Module } from '@nestjs/common';
import { BagsService } from './bags.service';

@Module({
  providers: [BagsService],
  exports: [BagsService],
})
export class BagsModule { }