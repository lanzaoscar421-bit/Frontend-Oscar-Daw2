import { Component , inject} from '@angular/core';
import { UsuariosServices  } from '../../services/usuarios-services';
import { Iusuario } from '../../interfaces/iusuario.interface';
import { RouterLink } from '@angular/router';

import { UsersCard } from '../../components/users-card/users-card';
@Component({
  imports: [UsersCard, RouterLink],
  selector: 'app-usuarios-list',
  styleUrl: './usuarios-list.css',
  templateUrl: './usuarios-list.html',
})
export class UsuariosList {
    usuariosArray: Iusuario [];

  private usuariosServices = inject(UsuariosServices);


  constructor() {
    this.usuariosArray = [];

  }

  ngOnInit(): void{

    this.usuariosArray = this.usuariosServices.getAllUsuarios();
  }
}
