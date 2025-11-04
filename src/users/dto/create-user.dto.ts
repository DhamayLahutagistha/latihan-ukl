// src/users/dto/create-user.dto.ts
import { IsString, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString() username: string;
  @IsString() password: string;
  @IsString() fullName: string;
  @IsOptional() @IsString() role?: string;
  @IsOptional() @IsString() kelas?: string;
}
