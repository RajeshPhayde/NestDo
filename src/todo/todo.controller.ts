import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { Todo } from './todo.entity';
import { ResponseDto } from './dto/response.dto';
import { JwtAuthGuard } from 'src/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('/todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body() createTodoDto: CreateTodoDto): Promise<ResponseDto<Todo>> {
    return this.todoService.create(createTodoDto);
  }

  @Get()
  findAll(): Promise<ResponseDto<Todo[]>> {
    return this.todoService.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<ResponseDto<void>> {
    return this.todoService.remove(id);
  }

  @Patch(':id')
  update(
    @Body() updateTodoDto: CreateTodoDto,
    @Param('id') id: number,
  ): Promise<ResponseDto<Todo>> {
    return this.todoService.update(id, updateTodoDto);
  }

  @Get(':id')
  getOne(@Param('id') id: number): Promise<ResponseDto<Todo>> {
    return this.todoService.findOne(id);
  }
}
