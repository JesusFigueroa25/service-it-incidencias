import { User } from './user';

export interface Employee {
  id: number;
  name: string;
  email: string;
  area: string;
  user: User;
}
