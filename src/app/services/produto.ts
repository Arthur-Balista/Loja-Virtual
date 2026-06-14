import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private api = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  listarProdutos() {
    return this.http.get<any[]>(this.api);
  }

  buscarProduto(id: number) {
    return this.http.get<any>(`${this.api}/${id}`);
  }
}