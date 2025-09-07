import { StoreService } from './store.service';
import { Store } from '../entities/store.entity';
export declare class StoreController {
    private readonly storeService;
    constructor(storeService: StoreService);
    findAll(): Promise<Store[]>;
    findOne(id: number): Promise<Store | null>;
    create(data: Partial<Store>): Promise<Store>;
    update(id: number, data: Partial<Store>): Promise<Store | null>;
    delete(id: number): Promise<void>;
}
