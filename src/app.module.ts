import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoModule } from './todo/todo.module'; // Import the TodoModule
import { UserModule } from './user/user.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql', // MySQL as the database
      host: '192.168.30.10', // The MySQL server address (replace with your actual DB server)
      port: 3306, // Default MySQL port
      username: 'root', // Your MySQL username
      password: 'root', // Your MySQL password
      database: 'todo_db', // The database name
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Automatically load entities
      synchronize: true, // Synchronize the database schema (set to false in production)
    }),
    TodoModule, // Import the TodoModule here
    UserModule,
  ],
  controllers: [], // Controllers are handled by the TodoModule, no need to add here
  providers: [], // Services are handled by the TodoModule, no need to add here
})
export class AppModule {}
