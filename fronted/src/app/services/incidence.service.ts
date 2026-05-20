import { Incidence } from './../models/incidence';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class IncidenceService {

  servidor: string = "http://localhost:8080/api"
  recurso: string = "incidences"

  constructor(private clienteHTTP: HttpClient) { }

  listar(){
    return this.clienteHTTP.get<Incidence[]>(this.servidor + "/" + this.recurso);
  }

  buscar(id:number){
    return this.clienteHTTP.get<Incidence>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }

  actualizar(objeto: Incidence){
    return this.clienteHTTP.put<Incidence>(this.servidor + "/" + this.recurso+"/"+objeto.id.toString(),objeto);
  }

  registrar(objeto: Incidence){
    return this.clienteHTTP.post<Incidence>(this.servidor + "/" + this.recurso,objeto);
  }

  eliminar(id:number){
    return this.clienteHTTP.delete<Incidence>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }
}
