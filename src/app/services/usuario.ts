import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private api = 'https://fakestoreapi.com/users';

  constructor(
    private http: HttpClient
  ) {}

  buscarUsuario(id: number) {

    return this.http.get<any>(
      `${this.api}/${id}`
    );
  }
}