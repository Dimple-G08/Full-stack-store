import { Repository } from 'typeorm';
import { Store } from '../entities/store.entity';
export declare class StoreService {
    private readonly storeRepository;
    constructor(storeRepository: Repository<Store>);
    findAll(): Promise<Store[]>;
    findOne(id: number): Promise<Store | null>;
    create(data: Partial<Store>): Promise<Store>;
    update(id: number, data: Partial<Store>): Promise<Store | null>;
    delete(id: number): Promise<void>;
}
