import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async validateUser(username: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (user && user.password === password) return user;
    return null;
  }

  async login(userId: number) {
    const token = 'token-' + Math.random().toString(36).substring(2);
    const expiresAt = new Date(Date.now() + 3600 * 1000);
    await this.prisma.token.create({ data: { userId, token, expiresAt } });
    return { token, expiresAt };
  }
}