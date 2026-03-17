import { Component, OnInit, ViewChild } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Producto } from '../home/producto';
import { NavController } from '@ionic/angular';
import { IonModal } from '@ionic/angular';
import { OverlayEventDetail } from '@ionic/core/components';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
})
export class ProductosPage implements OnInit {
  @ViewChild(IonModal) modal: IonModal;

  productos: Producto[] = [];
  producto: Producto = {
    _id: '',
    _rev: '',
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
  };

  selectedFile: File | null = null;
  modalIsOpen: boolean = false;

  constructor(private apiService: ApiService, private navCtrl: NavController) {}

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.apiService
      .getAllProductos()
      .then((productos: Producto[]) => {
        this.productos = productos.map(prod => ({ ...prod, seleccionado: false })); // Inicializar selección
        console.log('Productos cargados:', this.productos);
      })
      .catch((error: any) => {
        console.error('Error al cargar productos:', error);
      });
  }

  isAdmin(): boolean {
    const role = localStorage.getItem('role');
    return role === 'admin';
  }

  isUser(): boolean {
    const role = localStorage.getItem('role');
    return role === 'user';
  }

  ordenarProductos() {
    const productosSeleccionados = this.productos.filter(producto => producto.seleccionado);
    
    if (productosSeleccionados.length > 0) {
      // Navegar a la página de pedidos
      this.navCtrl.navigateForward('/pedido', { state: { productos: productosSeleccionados } });
    } else {
      alert('Por favor, selecciona al menos un producto.');
    }
  }

  abrirModal() {
    this.resetForm();
    this.modal.present();
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.producto.imagen = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  cancel() {
    this.modal.dismiss(null, 'cancel');
    this.resetForm();
  }

  confirm() {
    if (!this.producto._id) {
      this.producto._id = uuidv4();
    }

    const saveOrUpdate = this.producto._rev
      ? this.apiService.updateProducto(this.producto)
      : this.apiService.saveProducto(this.producto);

    saveOrUpdate
      .then((response: any) => {
        console.log('Producto guardado/actualizado:', response);
        this.modal.dismiss(this.producto, 'confirm');
        this.resetForm();
        this.cargarProductos();
      })
      .catch((error: any) => {
        console.error('Error al guardar/actualizar producto:', error);
      });
  }

  onWillDismiss(event: Event) {
    const ev = event as CustomEvent<OverlayEventDetail<string>>;
    if (ev.detail.role === 'confirm') {
      console.log('Producto registrado:', this.producto);
    }
  }

  resetForm() {
    this.producto = {
      _id: '',
      _rev: '',
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: '',
    };
    this.selectedFile = null;
  }

  editarProducto(producto: Producto) {
    this.producto = { ...producto };
    this.modal.present();
  }

  eliminarProducto(producto: Producto) {
    if (producto._id && producto._rev) {
      this.apiService
        .deleteProducto(producto._id, producto._rev)
        .then(() => {
          this.productos = this.productos.filter((p) => p._id !== producto._id);
          console.log('Producto eliminado con éxito');
        })
        .catch((error: any) => {
          console.error('Error al eliminar el producto:', error);
        });
    } else {
      console.error('El producto no tiene un id o rev válido.');
    }
  }
}
