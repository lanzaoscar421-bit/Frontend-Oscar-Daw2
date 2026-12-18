import { Component, effect, inject, ChangeDetectionStrategy } from '@angular/core';
import { Iusuario } from './../../interfaces/iusuario.interface';
import { Router } from '@angular/router';
import { UsuariosServices } from './../../services/usuarios-services';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-users-form',
  styleUrl: './users-form.css',
  templateUrl: './users-form.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class UsersForm {

usuariosForm: FormGroup;

  usuariosService = inject(UsuariosServices);
  router = inject(Router);

  constructor() {
    this.usuariosForm = new FormGroup({
      first_name: new FormControl(null, [Validators.required]),
      last_name: new FormControl(null, [Validators.required]),
      username: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      image: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required]),
    }, []);
  }

  getDataForm() {
    const usuario = this.usuariosForm.value as Iusuario;

    // Ajusta el nombre del método al que tengas en tu UsuariosServices (p. ej. insertUsuario o createUsuario)
    this.usuariosService.insertUsuario(usuario).subscribe({
      next: (respuesta) => {
        console.log('Usuario insertado correctamente:', respuesta);
        this.usuariosForm.reset();
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

}