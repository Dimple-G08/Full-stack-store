import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from '../entities/user.entity';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  findAll(): Promise<User[]> {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<User | null> {
    return this.userService.findOne(Number(id));
  }

  @Post()
  create(@Body() userDto: Partial<User>): Promise<User> {
    return this.userService.create(userDto);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() userDto: Partial<User>): Promise<User | null> {
    return this.userService.update(Number(id), userDto);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.userService.delete(Number(id));
  }
}
