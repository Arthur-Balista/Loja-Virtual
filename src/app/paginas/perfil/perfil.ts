import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent implements OnInit {

  usuario: any;

  constructor(
    private usuarioService: UsuarioService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.usuarioService
      .buscarUsuario(1)
      .subscribe((res) => {

        this.usuario = res;

        this.cdr.detectChanges();
      });
  }
}