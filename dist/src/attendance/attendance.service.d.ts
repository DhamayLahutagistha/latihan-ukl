import { PrismaService } from '../prisma/prisma.service';
export declare class AttendanceService {
    private prisma;
    constructor(prisma: PrismaService);
    record(userId: number, dto: any): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }>;
    history(userId: number): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }[]>;
    summary(userId: number, year: number, month: number): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }[]>;
    analysis(startDate: string, endDate: string, groupBy: string): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }[]>;
}
