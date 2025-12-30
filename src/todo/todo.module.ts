import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from 'src/user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Todo]), JwtModule, UserModule], // Import the Todo entity for use in the service
  controllers: [TodoController], // Add the TodoController
  providers: [TodoService], // Add the TodoService to handle business logic
})
export class TodoModule {}
