import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { UserService } from './user.service';
import { UserController } from './user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // User entity ko TypeORM repo inject karta hai
  providers: [UserService],                   // CRUD logic ke liye service
  controllers: [UserController],              // API endpoints ke liye controller
})
export class UserModule {}
