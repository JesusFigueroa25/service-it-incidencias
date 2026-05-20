import { Category } from './../models/category';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  servidor: string = "http://localhost:8080/api"
  recurso: string = "categories"

  constructor(private clienteHTTP: HttpClient) { }

  listar(){

    return this.clienteHTTP.get<Category[]>(this.servidor + "/" + this.recurso);
  }

  buscar(id:number){
    return this.clienteHTTP.get<Category>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }

  actualizar(categoria: Category){
    return this.clienteHTTP.put<Category>(this.servidor + "/" + this.recurso+"/"+categoria.id.toString(),categoria);
  }

  registrar(categoria: Category){
    return this.clienteHTTP.post<Category>(this.servidor + "/" + this.recurso,categoria);
  }

  eliminar(id:number){
    return this.clienteHTTP.delete<Category>(this.servidor + "/" + this.recurso+"/"+id.toString());
  }
}
