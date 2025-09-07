import { UserService } from './user.service';
import { User } from '../entities/user.entity';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User | null>;
    create(userDto: Partial<User>): Promise<User>;
    update(id: number, userDto: Partial<User>): Promise<User | null>;
    delete(id: number): Promise<void>;
}
