import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
    constructor(private aiService: AiService) { }

    @Post('suggest-rules')
    async suggestRules(@Body() body: any) {
        const { token, goal } = body;

        const suggestions = await this.aiService.suggestRules(token, goal);
        return { token, suggestions };
    }
}