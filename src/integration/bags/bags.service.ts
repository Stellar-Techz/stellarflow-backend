import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class BagsService {
  private baseUrl = 'https://public-api-v2.bags.fm/api/v1/';
  private apiKey = process.env.BAG_API_KEY;

  async getRecentTrades(tokenId: string) {
    try {
      const res = await axios.get(
        `${this.baseUrl}/trades?token=${tokenId}`,
        {
          headers: {
            'x-api-key': this.apiKey,
          },
        },
      );

      return res.data;
    } catch (err) {
      const errorData = err.response?.data;
      if (typeof errorData === 'string' && errorData.includes('<!DOCTYPE html>')) {
        console.error('Bags API Error: Route /trades not found. The API might not provide a direct trades feed endpoint.');
      } else {
        console.error('Error fetching real trades:', errorData || err.message);
      }
      console.log('Using mock trades...');
      return this.getMockTrades();
    }
  }

  getMockTrades() {
    return [
      {
        side: 'buy',
        amount: Math.random() * 2000,
        wallet: '0x123',
      },
    ];
  }
  async getMarketData(tokenId: string) {
    // Replace with real API later
    return {
      price: Math.random() * 10,
      priceChange: Math.random() * 30 - 15, // -15% to +15%
      volume: Math.random() * 20000,
    };
  }
}
//   // 📈 Trading Methods
//   async getTradeQuote(inputMint: string, outputMint: string, amount: string, slippageMode = 'auto', slippageBps?: number) {
//     try {
//       const params: any = { inputMint, outputMint, amount, slippageMode };
//       if (slippageMode === 'manual') params.slippageBps = slippageBps;

//       const res = await axios.get(`${this.baseUrl}/trade/quote`, {
//         params,
//         headers: { 'x-api-key': this.apiKey },
//       });
//       return res.data;
//     } catch (err) {
//       console.error('Error fetching trade quote:', err.response?.data || err.message);
//       throw err;
//     }
//   }

//   async createSwapTransaction(quoteResponse: any, userPublicKey: string) {
//     try {
//       const res = await axios.post(`${this.baseUrl}/trade/swap`,
//         { quoteResponse, userPublicKey },
//         { headers: { 'x-api-key': this.apiKey } }
//       );
//       return res.data;
//     } catch (err) {
//       console.error('Error creating swap transaction:', err.response?.data || err.message);
//       throw err;
//     }
//   }

//   async sendTransaction(signedTransaction: string) {
//     try {
//       const res = await axios.post(`${this.baseUrl}/solana/send-transaction`,
//         { transaction: signedTransaction },
//         { headers: { 'x-api-key': this.apiKey } }
//       );
//       return res.data;
//     } catch (err) {
//       console.error('Error sending transaction:', err.response?.data || err.message);
//       throw err;
//     }
//   }
// }