import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './components/nav-bar/nav-bar';
import { Footer } from './components/footer/footer';
import { UsuariosServices } from './services/usuarios-services';

@Component({
  imports: [RouterOutlet, NavBar, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('User-Mange-Angular');


  usuariosServices = inject(UsuariosServices);
}
