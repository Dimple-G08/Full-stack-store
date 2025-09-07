import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from '../entities/store.entity';

@Injectable()
export class StoreService {
  constructor(
    @InjectRepository(Store)
    private readonly storeRepository: Repository<Store>,
  ) {}

  findAll(): Promise<Store[]> {
    return this.storeRepository.find();
  }

  findOne(id: number): Promise<Store | null> {
    return this.storeRepository.findOneBy({ id });
  }

  create(data: Partial<Store>): Promise<Store> {
    const store = this.storeRepository.create(data);
    return this.storeRepository.save(store);
  }

  update(id: number, data: Partial<Store>): Promise<Store | null> {
    return this.storeRepository.save({ ...data, id });
  }

  async delete(id: number): Promise<void> {
    await this.storeRepository.delete(id);
  }
}
