import { IsNotEmpty, IsString } from 'class-validator';

export class UserDTO {
  @IsString()
  @IsNotEmpty({ message: 'User Name cannot be empty' })
  userName: string;
  @IsString()
  @IsNotEmpty({ message: 'Password cannot be empty' })
  password: string;
  @IsString()
  @IsNotEmpty({ message: 'Email cannot be empty' })
  email: string;
}
