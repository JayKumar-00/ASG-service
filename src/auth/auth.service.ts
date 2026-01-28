import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { Permission } from './permissions/permissions.enum';
import { Role } from './roles/roles.enum';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  // 🔑 ACCESS TOKEN
  // generateAccessToken(payload: any) {
  //   return this.jwtService.sign(payload, {
  //     secret: this.config.get<string>('JWT_ACCESS_SECRET', 'your_access_token'),
  //     expiresIn: '1d',
  //   });
  // }
  generateAccessToken(user: any) {
    const permissions =
      user.role === Role.ADMIN
        ? Object.values(Permission)
        : user.permissions || [];

    const payload = {
      sub: user.sub,
      email: user.email,
      role: user.role,
      permissions,
    };

    return this.jwtService.sign(payload, {
      secret: this.config.get<string>('JWT_ACCESS_SECRET', 'your_access_token'),
      expiresIn: '1d',
    });
  }

  // 🔁 REFRESH TOKEN
  generateRefreshToken(payload: any) {
    return this.jwtService.sign(payload, {
      secret: this.config.get<string>(
        'JWT_REFRESH_SECRET',
        'your_refresh_token',
      ),
      expiresIn: '7d',
    });
  }

  async hashToken(token: string) {
    return bcrypt.hash(token, 10);
  }

  async compareToken(token: string, hash: string) {
    return bcrypt.compare(token, hash);
  }
}
