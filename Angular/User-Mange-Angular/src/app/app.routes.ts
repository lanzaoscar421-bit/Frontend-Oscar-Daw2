import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound404 } from './pages/not-found404/not-found404';
import { UsuariosList } from './pages/users-list/usuarios-list';
import { UsersForm } from './pages/users-form/users-form';


export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home' },
    { path: 'home', component: Home },
    { path: 'usuarios', component: UsuariosList },
    {path: 'usuarios-form', component: UsersForm},
    { path: '**', component: NotFound404 }
];
