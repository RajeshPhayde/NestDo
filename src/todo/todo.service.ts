import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { ResponseDto } from './dto/response.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private todoRepository: Repository<Todo>,
  ) {}

  // create
  async create(createTodoDto: CreateTodoDto): Promise<ResponseDto<Todo>> {
    if (createTodoDto.title?.length <= 3) {
      throw new BadRequestException('Title must have a minimum length of 3.');
    }
    const todo = this.todoRepository.create(createTodoDto);
    const savedTodo = await this.todoRepository.save(todo);
    return {
      success: true,
      message: 'Todo created Successfully',
      data: savedTodo,
    };
  }

  // get all
  async findAll(): Promise<ResponseDto<Todo[]>> {
    const allTask = await this.todoRepository.find();
    return {
      success: true,
      message: 'All Tasks',
      data: allTask,
    };
  }

  // get by id
  async findOne(id: number): Promise<ResponseDto<Todo>> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (todo) {
      return {
        success: true,
        message: 'successfully retrived',
        data: todo,
      };
    }
    throw new NotFoundException(`Todo with ID ${id} not found!`);
  }

  // update
  async update(
    id: number,
    updateTodoDto: CreateTodoDto,
  ): Promise<ResponseDto<Todo>> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found!`);
    }
    await this.todoRepository.update(id, updateTodoDto);
    const updatedTodo = await this.todoRepository.findOne({ where: { id } });
    if (!updatedTodo) {
      throw new NotFoundException(`Todo with ID ${id} not updated!`);
    }
    return {
      success: true,
      message: 'updated successfully',
      data: updatedTodo,
    };
  }

  // remove
  async remove(id: number): Promise<ResponseDto<void>> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found!`);
    }
    const deletedVal = await this.todoRepository.delete(id);
    return {
      success: true,
      message: 'Deleted successfully',
    };
  }
}
