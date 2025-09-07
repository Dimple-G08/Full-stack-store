import { User } from './user.entity';
import { Store } from './store.entity';
export declare class Rating {
    id: number;
    stars: number;
    comment: string;
    created_at: Date;
    user: User;
    store: Store;
}
