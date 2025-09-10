import { Body, Controller, Get, Post, ValidationPipe } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { UsersService, User } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

//@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  async getUsers(): Promise<User[]> {
    return this.usersService.getUsers();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  async createUser(
    @Body(ValidationPipe) userData: CreateUserDto,
  ): Promise<User> {
    return this.usersService.createUser(userData);
  }
}
