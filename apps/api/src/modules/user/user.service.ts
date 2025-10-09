import { EntityManager } from '@mikro-orm/core';
import { ConflictException, Injectable } from '@nestjs/common';
import { User } from 'entities/user.entity';
import type {CreateUserDto} from '@trello/dtos';
import * as bcrypt from 'bcrypt';


@Injectable()
export class UserService {
  constructor(private readonly em: EntityManager) {}
  
  async findUserByEmail(email: string): Promise<User | null> {
    return this.em.findOne(User,{ email:email});
  }
  
  async createUser (payload: CreateUserDto) {
    const { fullname, email, password } = payload
    // On vérifie si l'utilisateur existe déjà
    const existingUser = await this.findUserByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists')
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = this.em.create(User, { 
      fullname, 
      email, 
      password: passwordHash,
      createdAt: new Date()
    });
    await this.em.persistAndFlush(newUser);
    return newUser;
  }
 

  findOneUser(userId: string) {
    return this.em.findOne(User,{id:userId});
  }

 
  // update(id: number, updateUserDto: UpdateUserDto) {
  //   return `This action updates a #${id} user`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} user`;
  // }
}
