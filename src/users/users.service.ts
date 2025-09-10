import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from 'src/prisma.service';

/**
 * Public user view returned by getUsers / createUser
 * password is NOT part of this public type.
 */
export interface User {
  id: string;
  name: string;
  phone?: string | null;
  email: string;
  age: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Internal user model
 * export if you need to persist passwords internally; do NOT return this from endpoints.
 *import * as bcrypt from 'bcrypt';
 *const hashed = await bcrypt.hash(dto.password, 10);
 *const internalUser: InternalUser = { ...newUser, password: hashed };
 * // guarda internalUser en BD/array seguro
 */
export interface InternalUser extends User {
  password: string; // hashed password in production
}

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getUsers(): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        age: true,
        createdAt: true,
        updatedAt: true,
        // password is excluded from select
      },
    });
    return users;
  }

  // we accept CreateUserDto (contains password) but do NOT return the password
  async createUser(user: CreateUserDto): Promise<User> {
    const newUser = await this.prisma.user.create({
      data: user,
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        age: true,
        createdAt: true,
        updatedAt: true,
        // password is excluded from select
      },
    });
    return newUser;
  }
}
