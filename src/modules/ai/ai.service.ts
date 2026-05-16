import { Injectable, Logger } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AiService {
    private readonly logger = new Logger(AiService.name);

    private client = new OpenAI({
        apiKey: process.env.OPENROUTER_API_KEY,
        baseURL: 'https://openrouter.ai/api/v1',
    });

    async suggestRules(token: string, goal: string) {
        const prompt = `
You are a crypto trading assistant for creator tokens.

Token: ${token}
User Goal: ${goal}

Generate 3 smart automation rules.

Each rule must include:
- name
- description
- condition (type + value if needed)
- action (type + percentage if sell)

Allowed condition types:
- whale_buy
- price_increase
- price_decrease
- high_volume

Allowed action types:
- alert
- sell

Return ONLY valid JSON array.
`;

        try {
            const response = await this.client.chat.completions.create({
                model: 'meta-llama/llama-3-8b-instruct',

                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],

                temperature: 0.7,
            });

            const text =
                response.choices[0].message.content || '[]';

            const cleaned = text
                .replace(/```json|```/g, '')
                .trim();

            return JSON.parse(cleaned);
        } catch (err) {
            this.logger.error(
                'AI rule generation error: ' + err.message,
            );

            // 🔥 fallback for demo reliability
            return [
                {
                    name: 'Whale Alert',
                    description: 'Notify when a whale buys',
                    condition: { type: 'whale_buy' },
                    action: { type: 'alert' },
                },
                {
                    name: 'Take Profit',
                    description: 'Sell 10% on 20% pump',
                    condition: {
                        type: 'price_increase',
                        value: 20,
                    },
                    action: {
                        type: 'sell',
                        percentage: 10,
                    },
                },
            ];
        }
    }

    async analyzeEvent(event: any) {
        const prompt = `
You are an AI crypto trading assistant.

Analyze this market event and give a SHORT actionable insight (1–2 sentences max).

Token: ${event.token}
Trade Type: ${event.side}
Amount: ${event.amount}
Whale Activity: ${event.isWhale}
Price Change: ${event.priceChange}%
Volume: ${event.volume}

Focus on:
- market direction (bullish/bearish)
- risk or opportunity
- what the user should consider doing

Keep it concise.
`;

        try {
            const response = await this.client.chat.completions.create({
                model: 'meta-llama/llama-3-8b-instruct',

                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],

                temperature: 0.5,
            });

            return (
                response.choices[0].message.content?.trim() ||
                'AI analysis unavailable'
            );
        } catch (error) {
            this.logger.error(
                'AI analysis error: ' + error.message,
            );

            return 'AI analysis unavailable';
        }
    }
}