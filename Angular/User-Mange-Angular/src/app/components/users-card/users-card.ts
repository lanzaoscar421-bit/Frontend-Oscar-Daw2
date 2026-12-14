import { ChangeDetectionStrategy,Component, inject,Input } from '@angular/core';
import { Iusuario } from './../../interfaces/iusuario.interface';
import { UsuariosServices } from './../../services/usuarios-services';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-users-card',
  styleUrl: './users-card.css',
  templateUrl: './users-card.html',
})
export class UsersCard {

  
  @Input() miUsuario !: Iusuario;

  usuariosServices = inject(UsuariosServices);


  //Eliminar

  deleteUsuario(miUsuario : Iusuario){

    this.usuariosServices.deleteUsuarioByName(miUsuario);
    

  }


}
