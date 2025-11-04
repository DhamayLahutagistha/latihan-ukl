import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
export declare class AuthController {
    private readonly authService;
    private readonly prisma;
    constructor(authService: AuthService, prisma: PrismaService);
    login(body: any): Promise<{
        message: string;
        user: {
            id: number;
            username: string;
            fullName: string;
            role: string;
        };
        token: string;
        expiresAt: Date;
    }>;
}
