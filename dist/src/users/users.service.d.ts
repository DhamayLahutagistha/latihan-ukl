import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: any): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    }>;
    findAll(): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    } | null>;
    update(id: number, data: any): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    }>;
    remove(id: number): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    }>;
}
