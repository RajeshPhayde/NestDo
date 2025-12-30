import { Body, Controller, Injectable, Post } from '@nestjs/common';
import { UserDTO } from './user dto/user.dto';
import { ResponseDto } from 'src/todo/dto/response.dto';
import { User } from './user.entity';
import { UserService } from './user.service';
import { LoginDto } from './user dto/login.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('/signup')
  async createUser(@Body() userDto: UserDTO): Promise<ResponseDto<User>> {
    return this.userService.createUser(userDto);
  }

  @Post('/login')
  async login(@Body() loginDto: LoginDto): Promise<ResponseDto<any>> {
    return this.userService.login(loginDto);
  }
}
