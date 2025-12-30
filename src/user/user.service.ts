import { ResponseDto } from 'src/todo/dto/response.dto';
import { User } from './user.entity';
import { UserInterface } from './user.interface';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserDTO } from './user dto/user.dto';
import { LoginDto } from './user dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService implements UserInterface {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}
  async createUser(userDto: UserDTO): Promise<ResponseDto<User>> {
    const user = await this.userRepository.findOne({
      where: {
        userName: userDto.userName,
      },
    });
    if (user) {
      throw new BadRequestException('User already exists...');
    }
    const newUser = this.userRepository.create(userDto);
    const savedUser = await this.userRepository.save(newUser);
    return {
      success: true,
      message: 'user created successfully',
      data: savedUser,
    };
  }
  async login(loginDto: LoginDto): Promise<ResponseDto<any>> {
    const available = await this.userRepository.findOne({
      where: {
        userName: loginDto.username,
        password: loginDto.password,
      },
    });
    if (!available) {
      throw new BadRequestException('Invalid username or password!!!!');
    }

    const payLoad = {
      userName: available.userName,
      email: available.email,
      userId: available.userId,
    };
    const token = this.jwtService.sign(payLoad);

    return {
      success: true,
      message: 'user logged innnn...',
      data: {
        token,
      },
    };
  }
}
