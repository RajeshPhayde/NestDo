import { ResponseDto } from 'src/todo/dto/response.dto';
import { User } from './user.entity';
import { UserDTO } from './user dto/user.dto';
import { LoginDto } from './user dto/login.dto';

export interface UserInterface {
  createUser(userDto: UserDTO): Promise<ResponseDto<User>>;
  login(loginDto: LoginDto): Promise<ResponseDto<any>>;
}
