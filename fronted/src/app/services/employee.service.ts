import { Employee } from './../models/employee';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  servidor: string = "http://localhost:8080/api"
  recurso: string = "employees"

  constructor(private clienteHTTP: HttpClient) { }

  listar(){

    return this.clienteHTTP.get<Employee[]>(this.servidor + "/" + this.recurso);
  }

  buscar(id:number){
    return this.clienteHTTP.get<Employee>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }

  actualizar(empleado: Employee){
    return this.clienteHTTP.put<Employee>(this.servidor + "/" + this.recurso+"/"+empleado.id.toString(),empleado);
  }

  registrar(empleado: Employee){
    return this.clienteHTTP.post<Employee>(this.servidor + "/" + this.recurso,empleado);
  }

  eliminar(id:number){
    return this.clienteHTTP.delete<Employee>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }
}
