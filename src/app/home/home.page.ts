import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { NavController } from '@ionic/angular';
import { Producto } from './producto';
import { Pedido } from './pedido';
import { Cliente } from './cliente';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  Productos: Producto[] = [];
  Pedidos: Pedido[] = [];
  Clientes: Cliente[] = [];

  constructor(private apiService: ApiService, private navCtrl: NavController) {}

  ngOnInit() {
    // Inicializa las bases de datos
    this.apiService.initProductosDB();
    this.apiService.initPedidosDB();
    this.apiService.initClientesDB();

    // Cargar todos los productos
    this.apiService
      .getAllProductos()
      .then((productos: Producto[]) => {
        this.Productos = productos;
        console.log('Productos:', this.Productos);
      })
      .catch((error: any) => {
        console.error('Error al cargar productos:', error);
      });

    // Cargar todos los pedidos
    this.apiService
      .getAllPedidos()
      .then((pedidos: Pedido[]) => {
        this.Pedidos = pedidos;
        console.log('Pedidos:', this.Pedidos);
      })
      .catch((error: any) => {
        console.error('Error al cargar pedidos:', error);
      });

    // Cargar todos los clientes
    this.apiService
      .getAllClientes()
      .then((clientes: Cliente[]) => {
        this.Clientes = clientes;
        console.log('Clientes:', this.Clientes);
      })
      .catch((error: any) => {
        console.error('Error al cargar clientes:', error);
      });
  }

  // Navegación a la página de productos
  productos() {
    this.navCtrl.navigateForward('/productos'); // Asegúrate de que la ruta esté configurada en tu routing
  }

  // Navegación a la página de órdenes/pedidos
  pedidos() {
    console.log('Navegando a la página de pedidos...');
    this.navCtrl.navigateForward('/pedidos'); // Revisa que la ruta sea correcta
  }

  // Navegación a la página de clientes (si es necesario)
  clientes() {
    this.navCtrl.navigateForward('/clientes'); // Asegúrate de que exista una ruta para clientes
  }
}
