import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { Producto, ProductoPedido } from '../home/producto'; // Asegúrate de que estas interfaces estén correctamente definidas
import { Pedido } from '../home/pedido'; // Importar la interfaz Pedido

@Component({
    selector: 'app-pedido',
    templateUrl: './pedido.page.html',
    styleUrls: ['./pedido.page.scss'],
})
export class PedidoPage implements OnInit {
    pedido: Pedido = {
        _id: this.generateId(), // Generar un ID único para el pedido
        cliente_id: '',
        nombreMatricula: '', // Agregar el campo requerido
        productos: [] as ProductoPedido[],
        mesa: '',
        mesero: '',
        fecha: new Date(), // Inicializar como objeto Date
        status: 'Pendiente'
    };

    constructor(private apiService: ApiService, private router: Router) {
        const navigation = this.router.getCurrentNavigation();
        if (navigation && navigation.extras.state) {
            this.pedido.productos = navigation.extras.state['productos'].map((producto: Producto) => ({
                producto_id: producto._id,
                cantidad: 1, // Inicializar con cantidad 1
                nota: ''
            })) || [];
        }
    }

    ngOnInit() {}

    // Método para guardar el pedido
    guardarPedido() {
        this.apiService.savePedido(this.pedido).then((response: any) => {
            console.log('Pedido guardado con éxito:', response);
            // Aquí puedes redirigir al usuario o mostrar un mensaje
            this.router.navigate(['/home']); // Redirigir a la página principal, por ejemplo
        }).catch((error: any) => {
            console.error('Error al guardar el pedido:', error);
            // Manejar el error de forma adecuada (ej. mostrar un mensaje al usuario)
        });
    }

    // Método para cancelar el pedido
    cancelar() {
        console.log('Pedido cancelado');
        this.router.navigate(['/home']); // Redirigir a la página principal
    }

    // Método para generar un ID único para el pedido
    private generateId(): string {
        return 'pedido_' + new Date().getTime(); // Generar un ID basado en la fecha
    }
}
