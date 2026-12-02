import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

export const FINANCE_PERMISSIONS_KEY = 'finance:permissions';
export const RequireFinancePermissions = (...permissions: string[]) =>
  SetMetadata(FINANCE_PERMISSIONS_KEY, permissions);

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authService: AuthService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const baseOk = await super.canActivate(context);
    if (!baseOk) return false;

    const req = context.switchToHttp().getRequest<{
      user?: {
        id?: string;
        sub?: string;
        tokenVersion?: number;
        coreSessionId?: string;
        permissions?: string[];
      };
    }>();

    const userId = req.user?.id || req.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Phiên đăng nhập không hợp lệ.');
    }

    const liveUser = await this.authService.verifyAccessState(
      userId,
      req.user?.tokenVersion,
      req.user?.coreSessionId,
    );
    req.user = liveUser;

    const required =
      this.reflector.getAllAndOverride<string[]>(FINANCE_PERMISSIONS_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? [];

    if (required.length > 0 && !liveUser.permissions.includes('*')) {
      const hasAll = required.every((p) => liveUser.permissions.includes(p));
      if (!hasAll) {
        throw new ForbiddenException('Bạn không có quyền thực hiện thao tác này.');
      }
    }

    return true;
  }
}
