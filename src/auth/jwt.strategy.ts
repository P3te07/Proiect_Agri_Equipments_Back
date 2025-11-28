import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private usersService: UsersService,
    private configService: ConfigService,
  ) {
    const secret = configService.get<string>('JWT_SECRET') || 'default-secret-change-this';
    console.log('🔐 JWT Strategy initialized');
    console.log('🔑 JWT Secret (first 10 chars):', secret.substring(0, 10));
    
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: any) {
    console.log('🔍 JWT Strategy validate called');
    console.log('📦 Payload:', payload);
    
    try {
      const user = await this.usersService.findOne(payload.sub);
      
      if (!user) {
        console.log('❌ User not found in database');
        throw new UnauthorizedException('User not found');
      }
      
      console.log('✅ User validated:', user.email);
      return user;
    } catch (error) {
      console.error('❌ Validation error:', error);
      throw new UnauthorizedException('Invalid token');
    }
  }
}