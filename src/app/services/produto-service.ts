import { HttpClient } from '@angular/common/http';
import {inject, Service } from '@angular/core';
import { Observable } from 'rxjs';


@Service()
export class ProdutoService  {
  #http = inject(HttpClient)

  constructor() {}

  obterProdutos(): Observable<any> {
    return this.#http.get("http://localhost:3000/produtos")
  }
}