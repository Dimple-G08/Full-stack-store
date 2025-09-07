import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { StoreService } from './store.service';
import { Store } from '../entities/store.entity';

@Controller('stores')
export class StoreController {
  constructor(private readonly storeService: StoreService) {}

  @Get()
  findAll(): Promise<Store[]> {
    return this.storeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Store | null> {
    return this.storeService.findOne(Number(id));
  }

  @Post()
  create(@Body() data: Partial<Store>): Promise<Store> {
    return this.storeService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Store>): Promise<Store | null> {
    return this.storeService.update(Number(id), data);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.storeService.delete(Number(id));
  }
}

