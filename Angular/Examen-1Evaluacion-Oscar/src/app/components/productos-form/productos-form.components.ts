import { Component, effect, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductosServices } from '../../services/productos-services';
import { Iproductos } from '../../interfaces/iproductos.interface';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-productos-form',
  styleUrl: './productos-form.components.css',
  templateUrl: './productos-form.components.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProductosFormComponents {
  productoForm : FormGroup;

  productosServices = inject(ProductosServices);

  constructor() {
    this.productoForm = new FormGroup({

    name: new FormControl(null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]),
    description: new FormControl(null, [Validators.required, Validators.maxLength(500)]),
    price: new FormControl(null ,[Validators.required, Validators.min(1), Validators.max(3000)]),
    category: new FormControl(null, [Validators.required]),
    image: new FormControl(null, [Validators.required, Validators.pattern(/^https?:\/\/.+/)]),
    active: new FormControl(true, []),
    id: new FormControl(null, []),
    });
  }

    checkControl(controlName: string, validator: string): boolean {
        const control = this.productoForm.get(controlName);
        return !!control?.hasError(validator) && !!control?.touched;
    }

  getDataForm(){

    let producto:Iproductos = this.productoForm.value as Iproductos;

    producto.id = -1;

    this.productosServices.addProducto(producto);

    this.productoForm.reset();

  }


}
