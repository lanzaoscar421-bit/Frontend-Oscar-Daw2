import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound404 } from './pages/not-found404/not-found404';
import { UsuariosList } from './pages/usuarios-list/usuarios-list';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home' },
    { path: 'home', component: Home },
    { path: 'usuarios', component: UsuariosList },
    { path: '**', component: NotFound404 }
];
