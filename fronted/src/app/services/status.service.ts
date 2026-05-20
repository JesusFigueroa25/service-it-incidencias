import { Status } from './../models/status';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StatusService {

  servidor: string = "http://localhost:8080/api"
  recurso: string = "status"

  constructor(private clienteHTTP: HttpClient) { }

  listar(){
    return this.clienteHTTP.get<Status[]>(this.servidor + "/" + this.recurso);
  }

  buscar(id:number){
    return this.clienteHTTP.get<Status>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }

  actualizar(objeto: Status){
    return this.clienteHTTP.put<Status>(this.servidor + "/" + this.recurso+"/"+objeto.id.toString(),objeto);
  }

  registrar(objeto: Status){
    return this.clienteHTTP.post<Status>(this.servidor + "/" + this.recurso,objeto);
  }

  eliminar(id:number){
    return this.clienteHTTP.delete<Status>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }
}
