import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {

  //decorator that tells NestJS to inject the TypeORM repository for the Category entity into your service.
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User> //NestJS injects a Repository<User> instead of HttpClient similar to Angular (constructor(private http: HttpClient) {})

  ){}

  /**
   *  Create entity -> Save to database
   *  create(): Create entity object
   *  save(): Insert/update database
   * @param body 
   * @returns 
   */
  async create(body: CreateUserDto) {
    const user = this.userRepository.create(body); 
    return this.userRepository.save(user);
  }

  async findAll() {
    const users = await this.userRepository.find();
    const total = await this.userRepository.count();
    console.log('Total users:', total);
    return {total, users};
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOne({
      where: { user_id: id },
      relations: {
        address: true
      }
    });
    if(!user) {
      throw new NotFoundException(`User ${id} not found.`);
    }
    return user;
  }

  async update(id: number, body: UpdateUserDto) {
    const user = await this.findOne(id);
    Object.assign(user, body)
    return this.userRepository.save(user);
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    return this.userRepository.remove(user);
  }
}
