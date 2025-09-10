import {
  Controller,
  Get,
  HttpCode,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { ValidateUserPipe } from './pipes/validate-user/validate-user.pipe';
import { AuthGuard } from './guards/auth/auth.guard';

@Controller('/')
export class HelloController {
  @Get('/hello')
  index(@Req() request: Request, @Res() response: Response) {
    console.log(request.url);
    response.status(200).json({ message: 'Hello World!' });
  }

  @Get('new')
  @HttpCode(201)
  somethingNew() {
    return 'This is something new!';
  }

  @Get('not-found')
  @HttpCode(404)
  notFoundPage() {
    return '404 Not Found Page';
  }

  @Get('error')
  @HttpCode(500)
  errorPage() {
    return 'Error Route';
  }

  @Get('ticket/:num') // this param is a string by default
  getNumber(@Param('num', ParseIntPipe) num: number) {
    console.log(typeof num); // number
    return `Your ticket number is ${num + 14}`;
  }

  @Get('active/:status')
  @UseGuards(AuthGuard)
  isUserActive(@Param('status', ParseBoolPipe) status: boolean) {
    console.log(typeof status); // boolean
    return status;
  }

  @Get('greet')
  @UseGuards(AuthGuard)
  greet(@Query(ValidateUserPipe) query: { name: string; age: number }) {
    console.log(typeof query.name); // string
    console.log(typeof query.age); // number
    return `Hello ${query.name}, you are ${query.age + 30} years old!`;
  }
}
