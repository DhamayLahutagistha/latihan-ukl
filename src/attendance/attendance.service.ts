import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async record(userId: number, dto: any) {
    return this.prisma.attendance.create({
      data: {
        userId,
        status: dto.status,
        note: dto.note,
        timestamp: new Date(),
      },
    });
  }

  async history(userId: number) {
    return this.prisma.attendance.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
    });
  }

  async summary(userId: number, year: number, month: number) {
    return this.prisma.attendance.findMany({
      where: {
        userId,
        timestamp: {
          gte: new Date(year, month - 1, 1),
          lt: new Date(year, month, 1),
        },
      },
    });
  }

  async analysis(startDate: string, endDate: string, groupBy: string) {
    return this.prisma.attendance.findMany({
      where: {
        timestamp: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      },
    });
  }
}