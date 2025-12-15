import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Param,
  Body,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /users
  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  // GET /users/:id
  @Get(':id')
  getUserById(@Param('id') id: string) {
    const member = this.usersService.getUserById(id);

    if (!member) {
      throw new NotFoundException('Member not found');
    }

    return member;
  }

  // POST /users
  @Post()
  createUser(@Body() body: { name: string; age: number; email: string }) {
    const { name, age, email } = body;

    if (!name || !age || !email) {
      throw new BadRequestException('Please include a name, age, and email');
    }

    return this.usersService.createUser({ name, age, email });
  }

  // PUT /users/:id
  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: any) {
    const updatedMember = this.usersService.updateUser(id, body);

    if (!updatedMember) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }

    return {
      message: 'Member updated',
      member: updatedMember,
    };
  }

  // DELETE /users/:id
  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    const members = this.usersService.deleteUser(id);

    if (!members) {
      throw new NotFoundException(`Member with ID ${id} has been deleted`);
    }

    return {
      message: 'Member deleted',
      members: members.filter((member) => member.id !== parseInt(id)),
    };
  }

  // PATCH /users/:id/deactivate
  @Patch(':id/deactivate')
  deactivateUser(@Param('id') id: string) {
    const response = this.usersService.deactivateUser(id);

    if (response.error) {
      throw new NotFoundException(response.message);
    }

    return {
      message: response.message,
      code: response.code,
      member: response.member,
    };
  }

  // DELETE /users/inactive
  @Delete('inactive')
  deleteInactiveUsers() {
    const members = this.usersService.deleteInactiveUsers();

    if (!members) {
      throw new NotFoundException('No inactive members found');
    }

    return {
      message: 'All inactive members have been deleted',
      members,
    };
  }

  // PATCH /users/:id/activate
  @Patch(':id/activate')
  activateUser(@Param('id') id: string) {
    const response = this.usersService.activateUser(id);

    if (response.error) {
      throw new NotFoundException(response.message);
    }

    return {
      message: response.message,
      member: response.member,
    };
  }
}
