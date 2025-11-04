import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly prisma: PrismaService,
  ) {}

  @Post('login')
  async login(@Body() body: any) {
    const { username, password } = body;

    if (!username || !password) {
      throw new BadRequestException('Username dan password harus diisi!');
    }

    const user = await this.authService.validateUser(username, password);
    if (!user) {
      throw new BadRequestException('Username atau password salah!');
    }

    // login() di AuthService cuma butuh userId sekarang
    const result = await this.authService.login(user.id);
    return {
      message: 'Login berhasil',
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
      },
      token: result.token,
      expiresAt: result.expiresAt,
    };
  }
}