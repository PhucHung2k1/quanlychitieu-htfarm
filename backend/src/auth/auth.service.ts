import {
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';

export interface CoreIamPayload {
  user: {
    id: string;
    username: string;
    fullName: string;
    organizationId: string;
    departmentId: string | null;
    status: string;
    tokenVersion: number;
    mustChangePassword: boolean;
  };
  roleIds: string[];
  roles: string[];
  permissions: string[];
  sessionId?: string;
}

@Injectable()
export class AuthService {
  private readonly iamTimeoutMs = 5000;

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  private getIamBaseUrl(): string {
    return (process.env.IAM_INTERNAL_BASE_URL || 'http://127.0.0.1:3100/api/v1').replace(/\/+$/, '');
  }

  private getIamSecret(): string {
    const secret = process.env.IAM_INTERNAL_SECRET || process.env.DOCS_IAM_INTERNAL_SECRET;
    if (!secret) {
      throw new ServiceUnavailableException('Chưa cấu hình IAM_INTERNAL_SECRET.');
    }
    return secret;
  }

  async requestCoreIam<T>(path: string, init: RequestInit): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.iamTimeoutMs);
    try {
      const response = await fetch(`${this.getIamBaseUrl()}${path}`, {
        ...init,
        signal: controller.signal,
        headers: {
          'content-type': 'application/json',
          'x-internal-secret': this.getIamSecret(),
          ...(init.headers ?? {}),
        },
      });
      const text = await response.text();
      let parsed: Record<string, any> | null = null;
      try {
        parsed = text ? JSON.parse(text) : null;
      } catch {
        parsed = null;
      }
      if (response.status === 401) {
        throw new UnauthorizedException(parsed?.message || 'Xác thực Core IAM không hợp lệ.');
      }
      if (response.status === 429) {
        throw new HttpException(
          parsed?.message || 'Tài khoản đang bị tạm khóa.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
      if (!response.ok || !parsed) {
        throw new ServiceUnavailableException('Hệ thống xác thực Core IAM tạm thời không khả dụng.');
      }
      return (parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed) as T;
    } catch (error) {
      if (
        error instanceof UnauthorizedException ||
        error instanceof ServiceUnavailableException ||
        error instanceof HttpException
      ) {
        throw error;
      }
      throw new ServiceUnavailableException('Không thể kết nối tới Core IAM.');
    } finally {
      clearTimeout(timer);
    }
  }

  private async ensureShadowUser(payload: CoreIamPayload) {
    await this.prisma.user.upsert({
      where: { id: payload.user.id },
      update: {
        username: payload.user.username,
        fullName: payload.user.fullName || payload.user.username,
      },
      create: {
        id: payload.user.id,
        username: payload.user.username,
        password: '!CORE_IAM_MANAGED!',
        fullName: payload.user.fullName || payload.user.username,
      },
    });
  }

  private buildAuthResult(iamState: CoreIamPayload, coreSessionId?: string) {
    const financePermissions = iamState.permissions.filter(
      (p) => p === '*' || p.startsWith('chitieu.'),
    );
    if (financePermissions.length === 0) {
      throw new ForbiddenException('Tài khoản không có quyền truy cập Quản lý chi tiêu.');
    }
    const payload = {
      sub: iamState.user.id,
      username: iamState.user.username,
      fullName: iamState.user.fullName || iamState.user.username,
      coreSessionId: coreSessionId || iamState.sessionId,
      tokenVersion: iamState.user.tokenVersion,
    };
    const accessToken = this.jwtService.sign(payload);
    return {
      accessToken,
      user: {
        id: iamState.user.id,
        username: iamState.user.username,
        fullName: iamState.user.fullName || iamState.user.username,
        roles: iamState.roles,
        permissions: financePermissions,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const iamState = await this.requestCoreIam<CoreIamPayload>(
      '/internal/iam/verify-credentials',
      {
        method: 'POST',
        body: JSON.stringify({
          username: loginDto.username,
          password: loginDto.password,
        }),
      },
    );
    await this.ensureShadowUser(iamState);
    return this.buildAuthResult(iamState);
  }

  async ssoExchange(coreAccessToken: string) {
    if (!coreAccessToken) {
      throw new UnauthorizedException('Thiếu phiên đăng nhập trung tâm.');
    }
    const iamState = await this.requestCoreIam<CoreIamPayload>(
      '/internal/iam/verify-token',
      {
        method: 'POST',
        body: JSON.stringify({ accessToken: coreAccessToken }),
      },
    );
    await this.ensureShadowUser(iamState);
    return this.buildAuthResult(iamState, iamState.sessionId);
  }

  async verifyAccessState(userId: string, tokenVersion?: number, coreSessionId?: string) {
    const query = coreSessionId ? `?sessionId=${encodeURIComponent(coreSessionId)}` : '';
    const iamState = await this.requestCoreIam<CoreIamPayload>(
      `/internal/iam/users/${encodeURIComponent(userId)}/access-state${query}`,
      { method: 'GET' },
    );
    if (typeof tokenVersion === 'number' && iamState.user.tokenVersion !== tokenVersion) {
      throw new UnauthorizedException('Phiên đăng nhập đã bị thu hồi.');
    }
    const financePermissions = iamState.permissions.filter(
      (p) => p === '*' || p.startsWith('chitieu.'),
    );
    if (financePermissions.length === 0) {
      throw new ForbiddenException('Tài khoản không có quyền truy cập Quản lý chi tiêu.');
    }
    return {
      id: iamState.user.id,
      username: iamState.user.username,
      fullName: iamState.user.fullName || iamState.user.username,
      roles: iamState.roles,
      permissions: financePermissions,
    };
  }

  async getAllUsers() {
    return this.prisma.user.findMany({
      select: { id: true, username: true, fullName: true },
    });
  }
}
