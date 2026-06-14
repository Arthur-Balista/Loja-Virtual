import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  entrar(): void {

    this.authService.login(
      this.username,
      this.password
    )
    .subscribe({
      next: (res) => {

        localStorage.setItem(
          'token',
          res.token
        );

        alert('Login realizado com sucesso!');

        this.router.navigate(['/perfil']);
      },

      error: () => {

        alert('Usuário ou senha inválidos.');

      }
    });
  }
}