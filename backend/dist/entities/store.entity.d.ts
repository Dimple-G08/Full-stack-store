import { User } from './user.entity';
export declare class Store {
    id: number;
    name: string;
    address: string;
    phone: string;
    category: string;
    created_at: Date;
    owner: User;
}
