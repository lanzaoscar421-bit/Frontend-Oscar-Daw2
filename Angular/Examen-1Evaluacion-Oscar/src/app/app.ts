import { ProductosServices } from './services/productos-services';
import { Component, signal , inject} from '@angular/core';
import { ProductosListComponents } from './components/productos-list/productos-list.components';
import { ProductosFormComponents } from './components/productos-form/productos-form.components';


@Component({
  imports: [ProductosListComponents, ProductosFormComponents],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Examen-1Evaluacion-Oscar');

  productosServices = inject(ProductosServices);
}
