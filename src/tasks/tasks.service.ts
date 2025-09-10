import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateTaskDto } from './dto/create-task.dto';
import type { UpdateTaskDto } from './dto/update-task.dto';
import type { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import type { GetTasksFilterDto } from './dto/get-tasks-filter.dto';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'DONE';
}

export interface User {
  name: string;
  age: number;
  tasks: Task[];
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  getTasks(filterDto: GetTasksFilterDto): Task[] {
    const { status, search } = filterDto;
    let tasks = this.tasks;

    if (status) {
      tasks = tasks.filter((task) => task.status === status);
    }

    if (search) {
      tasks = tasks.filter(
        (task) =>
          task.title.toLowerCase().includes(search.toLowerCase()) ||
          task.description.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return tasks;
  }

  getTask(id: string): Task {
    const taskFound = this.tasks.find((task) => task.id === id);

    if (!taskFound) {
      throw new NotFoundException(`Task with ID '${id}' not found`);
    }

    return taskFound;
  }

  createTask(taskDto: CreateTaskDto): Task {
    const task: Task = {
      ...taskDto,
      id: (this.tasks.length + 1).toString(),
      status: 'OPEN',
    };

    this.tasks.push(task);

    return task;
  }

  updateTask(id: string, updateTaskDto: UpdateTaskDto): Task {
    const task = this.getTask(id);

    Object.assign(task, updateTaskDto);

    return task;
  }

  deleteTask(id: string): void {
    const found = this.getTask(id);

    this.tasks = this.tasks.filter((task) => task.id !== found.id);
  }

  updateTaskStatus(id: string, updateTaskStatusDto: UpdateTaskStatusDto): Task {
    const task = this.getTask(id);

    task.status = updateTaskStatusDto.status;

    return task;
  }
}
