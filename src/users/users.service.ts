import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { v4 as uuidv4 } from 'uuid';
import { Member } from './dummy-data/Members';
const members: Member[] = require('../dummy-data/Members.ts');
// type Member = any;


interface CreateUserData {
  name: string;
  age: number;
  email: string;
}

interface UpdateUserData {
  name?: string;
  age?: number;
  email?: string;
}

interface ServiceResponse {
  error: boolean;
  message: string;
  code?: number;
  member?: Member;
}


@Injectable()
export class UsersService {
  // get all users
  getAllUsers() {
    return members;
  }

  // get user by ID
  getUserById(id: string) {
    return members.find((item) => item.id === Number(id));
  }

  // create user
  createUser(data: { name: string; age: number; email: string; status?: 'active' | 'inactive' }) {
    const newMember = {
      id: Math.floor(Math.random() * 10000),
      name: data.name,
      age: data.age,
      email: data.email,
      status: 'active' as const,
    };

    members.push( newMember );
    return newMember;
  }

  // update user
  updateUser(id: string, data: any) {
    const member = members.find((m) => m.id === Number(id));

    if (!member) {
      return null;
    }

    member.name = data.name ?? member.name;
    member.email = data.email ?? member.email;
    member.age = data.age ?? member.age;

    return member;
  }

  // delete user
  deleteUser(id: string) {
    const index = members.findIndex((member) => member.id === Number(id));

    if (index === -1) {
      return null;
    }

    members.splice(index, 1);
    return members;
  }

  // deactivate user
  deactivateUser(id: string) {
    const member = members.find((member) => member.id === Number(id));

    if (!member) {
      return {
        error: true,
        message: `member with id ${id} not found`,
        code: 404,
      };
    }

    if (member.status === 'inactive') {
      return {
        error: true,
        message: `member with id ${id} is already deactivated`,
        code: 400,
      };
    }

    member.status = 'inactive';

    return {
      error: false,
      message: `member with id ${id} deactivated`,
      code: 200,
      member,
    };
  }

  // delete all inactive users
  deleteInactiveUsers() {
    const inactiveMembers = members.filter(
      (member) => member.status === 'inactive',
    );

    if (inactiveMembers.length === 0) {
      return null;
    }

    for (let i = members.length - 1; i >= 0; i--) {
      if (members[i].status === 'inactive') {
        members.splice(i, 1);
      }
    }

    return members;
  }

  // activate user
  activateUser(id: string) {
    const member = members.find((member) => member.id === Number(id));

    if (!member) {
      return {
        error: true,
        message: `member with id ${id} not found`,
        code: 404,
      };
    }

    if (member.status === 'active') {
      return {
        error: true,
        message: `member with id ${id} is already active`,
        code: 400,
      };
    }

    member.status = 'active';

    return {
      error: false,
      message: `member with id ${id} activated`,
      code: 200,
      member,
    };
  }
}
