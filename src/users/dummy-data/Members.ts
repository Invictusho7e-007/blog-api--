

export interface Member {
  id: number;
  name: string;
  age: number;
  email: string;
  status: 'active' | 'inactive';
}


const members: Member[] = [
  {
    name: 'John English',
    age: 30,
    email: 'johnnyenglish@gmail.com',
    status: 'active',
    id: 1,
  },
  {
    name: 'Peter Parker',
    age: 43,
    email: 'peterparker@gmail.com',
    status: 'active',
    id: 2,
  },
  {
    name: 'Luke Cage',
    age: 25,
    email: 'lcage@gmail.com',
    status: 'inactive',
    id: 3,
  },
];
export default members; // Exporting members data for use in other files

