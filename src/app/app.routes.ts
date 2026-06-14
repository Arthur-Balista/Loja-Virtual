import { Routes } from '@angular/router';

import { HomeComponent } from './paginas/home/home';
import { ProdutoComponent } from './paginas/produto/produto';
import { LoginComponent } from './paginas/login/login';
import { PerfilComponent } from './paginas/perfil/perfil';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'produto/:id', component: ProdutoComponent },
    { path: 'login', component: LoginComponent },
    { path: 'perfil', component: PerfilComponent }
];