// src/attendance/dto/record-attendance.dto.ts
import { IsOptional, IsString } from 'class-validator';

export class RecordAttendanceDto {
  @IsOptional() userId?: number;
  @IsString() status: string;
  @IsOptional() note?: string;
  @IsOptional() timestamp?: string;
}
// src/attendance/dto/record-attendance.dto.ts