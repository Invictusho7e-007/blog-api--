export class CreateUserDto {
  id: number;
  name: string;
  email?: string;
  age: number;
  status: 'active' | 'inactive';
}
