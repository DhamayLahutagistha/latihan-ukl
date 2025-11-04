import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    }>;
    findOne(id: string): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    } | null>;
    update(id: string, body: any): Promise<{
        id: number;
        username: string;
        password: string;
        fullName: string;
        role: string;
        kelas: string | null;
        createdAt: Date;
    }>;
}
