import { Store } from './store.entity';
import { Rating } from './rating.entity';
export declare class User {
    id: number;
    name: string;
    email: string;
    password: string;
    address: string;
    role: string;
    created_at: Date;
    stores: Store[];
    ratings: Rating[];
}
