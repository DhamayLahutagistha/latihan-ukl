// src/attendance/attendance.controller.ts
import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('api/attendance')
export class AttendanceController {
  constructor(private service: AttendanceService) {}

  @Post()
  record(@Body() dto: any) {
    // Assumption: dto.userId is provided OR you derive from JWT.
    const userId = dto.userId;
    return this.service.record(userId, dto);
  }

  @Get('history/:userId')
  history(@Param('userId') userId: string) {
    return this.service.history(+userId);
  }

  @Get('summary/:userId')
  summary(@Param('userId') userId: string, @Query('year') year?: string, @Query('month') month?: string) {
    const y = year ? +year : new Date().getFullYear();
    const m = month ? +month : new Date().getMonth() + 1;
    return this.service.summary(+userId, y, m);
  }

  @Post('analysis')
  analysis(@Body() body: any) {
    return this.service.analysis(body.startDate, body.endDate, body.groupBy || 'kelas');
  }
}
// src/attendance/attendance.controller.ts