import { AttendanceService } from './attendance.service';
export declare class AttendanceController {
    private service;
    constructor(service: AttendanceService);
    record(dto: any): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }>;
    history(userId: string): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }[]>;
    summary(userId: string, year?: string, month?: string): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }[]>;
    analysis(body: any): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.AttendanceStatus;
        note: string | null;
        timestamp: Date;
    }[]>;
}
