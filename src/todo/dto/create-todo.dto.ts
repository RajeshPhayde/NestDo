import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty({ message: 'Title cannot be empty' }) // Ensures title is not an empty string
  @MinLength(3, { message: 'Title must be at least 3 characters long' }) // Enforces minimum length of 3
  title: string;

  @IsBoolean()
  @IsOptional()
  status?: boolean;
}
