import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as nacl from 'tweetnacl';
import { PublicKey } from '@solana/web3.js';
import * as crypto from 'crypto';
import bs58 from 'bs58';
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) { }

  async generateNonce(wallet: string) {
    const nonce = `
Sign this message to authenticate with BagFlow

Wallet: ${wallet}
Nonce: ${crypto.randomBytes(16).toString('hex')}
`;
    await this.usersService.upsertUser(wallet);
    await this.usersService.updateNonce(wallet, nonce);

    return nonce;
  }
  async verifySignature(wallet: string, signature: string) {
    const user = await this.usersService.getUserByWallet(wallet);
    if (!user || !user.nonce) {
      throw new UnauthorizedException('No nonce found for this wallet. Please request a nonce first.');
    }

    try {
      const message = user.nonce;
      const messageBytes = new TextEncoder().encode(message);
      const signatureBytes = bs58.decode(signature);
      const publicKeyBytes = new PublicKey(wallet).toBytes();

      const isValid = nacl.sign.detached.verify(
        messageBytes,
        signatureBytes,
        publicKeyBytes,
      );

      if (!isValid) {
        throw new UnauthorizedException('Invalid signature');
      }

      // Clear nonce after successful verification to prevent replay attacks
      await this.usersService.updateNonce(wallet, null);

      return this.login(wallet);
    } catch (error) {
      throw new UnauthorizedException('Signature verification failed: ' + error.message);
    }
  }

  async login(wallet: string) {
    const payload = { sub: wallet, wallet };
    return {
      access_token: this.jwtService.sign(payload),
      wallet,
    };
  }
}
