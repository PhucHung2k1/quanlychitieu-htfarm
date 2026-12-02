import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'htfarm-super-secure-jwt-secret-key-2026',
    });
  }

  async validate(payload: { sub: string; username: string; tokenVersion?: number; coreSessionId?: string }) {
    return {
      id: payload.sub,
      sub: payload.sub,
      username: payload.username,
      tokenVersion: payload.tokenVersion,
      coreSessionId: payload.coreSessionId,
    };
  }
}
