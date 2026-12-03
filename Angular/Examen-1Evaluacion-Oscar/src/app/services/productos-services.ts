import { Iproductos } from './../interfaces/iproductos.interface';
import { Service, signal } from '@angular/core';

@Service()
export class ProductosServices{
    private arrProductos : Iproductos[];
    private url: string = "http://localhost:8080/api/products";
    private id : number;

    productoToEdit = signal<Iproductos | null>(null);

    constructor(){
        this.arrProductos = [];
        this.connectProductos();
        this.id = this.arrProductos.length;
    }


    private connectProductos(){

    fetch(this.url)
        .then(response => response.json())
        .then(datos => {
            datos.forEach((element: any, index: number) => {
                let producto: Iproductos = element as Iproductos;
                producto.id = index;
                this.arrProductos.push(producto);
            });
            this.id = this.arrProductos.length;
            console.log(this.arrProductos);
        });

    }

    getAllProductos(): Iproductos[]{
        return this.arrProductos;
    }


    addProducto(producto : Iproductos): void{

            if (!this.arrProductos.includes(producto) && producto != null) {
            producto.id = this.id;
            this.arrProductos.push(producto);
            this.id++;
        }

    }


    deleteProducto(miProducto : Iproductos): void{
        let i = this.arrProductos.findIndex(producto => producto.name == miProducto.name);
        if (i != -1 && i >= 0 && i < this.arrProductos.length) {
            this.arrProductos.splice(i, 1);
        }
    }

}