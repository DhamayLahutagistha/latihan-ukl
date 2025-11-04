import { PrismaService } from '../prisma/prisma.service';
export declare class AuthService {
    private prisma;
    constructor(prisma: PrismaService);
    validateUser(username: string, password: string): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    } | null>;
    login(userId: number): Promise<{
        token: string;
        expiresAt: Date;
    }>;
}
