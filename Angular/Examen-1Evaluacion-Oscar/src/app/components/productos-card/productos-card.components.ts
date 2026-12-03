import { Iproductos } from '../../interfaces/iproductos.interface';
import { ProductosServices } from '../../services/productos-services';
import { ChangeDetectionStrategy,Component, inject,Input  } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-productos-card',
  styleUrl: './productos-card.components.css',
  templateUrl: './productos-card.components.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProductosCardComponents {

  @Input() miProducto !: Iproductos;


  productosService = inject(ProductosServices);

  deleteProducto(miProducto: Iproductos){

    this.productosService.deleteProducto(miProducto);
  

  }
}
