import { Employee } from "./employee";
import { Technical } from "./technical";
import { Status } from "./status";
import { Category } from "./category";

export interface Incidence {
  id: number;
  titulo: string;
  description: string;
  creationDate: Date;
  updateDate: Date;
  employee: Employee;
  technical: Technical;
  status: Status;
  category: Category;
}