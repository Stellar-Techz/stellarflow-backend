import { Controller, Get, Param } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) { }

  @Get('check/:tokenId')
  async check(@Param('tokenId') tokenId: string) {
    const result = await this.eventsService.checkToken(tokenId);

    return {
      success: true,
      token: tokenId,
      checkedAt: new Date(),
      result,
    };
  }

}
