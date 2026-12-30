import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { type JwtPayload, verifyJwt } from '../../common/utils/jwt';

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token autentikasi tidak ditemukan');
    }

    const token = authHeader.slice('Bearer '.length).trim();
    const payload = verifyJwt(token);

    if (!payload) {
      throw new UnauthorizedException('Token tidak valid atau sudah kedaluwarsa');
    }

    request.user = payload;
    return true;
  }
}
