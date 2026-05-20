import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Technical } from '../models/technical';

@Injectable({
  providedIn: 'root'
})
export class TechnicalService {

  servidor: string = "http://localhost:8080/api"
  recurso: string = "technicals"

  constructor(private clienteHTTP: HttpClient) { }

  listar(){
    return this.clienteHTTP.get<Technical[]>(this.servidor + "/" + this.recurso);
  }

  buscar(id:number){
    return this.clienteHTTP.get<Technical>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }

  actualizar(objeto: Technical){
    return this.clienteHTTP.put<Technical>(this.servidor + "/" + this.recurso+"/"+objeto.id.toString(),objeto);
  }

  registrar(objeto: Technical){
    return this.clienteHTTP.post<Technical>(this.servidor + "/" + this.recurso,objeto);
  }

  eliminar(id:number){
    return this.clienteHTTP.delete<Technical>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }
}
