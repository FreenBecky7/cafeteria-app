import { Injectable } from '@angular/core';
import PouchDB from 'pouchdb';
import { Producto } from '../home/producto';
import { Cliente } from '../home/cliente';
import { Pedido } from '../home/pedido';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  localDB: any;
  localDB1: any; // Base de datos para pedidos
  localDB2: any;

  Productos: Producto[] = [];
  Clientes: Cliente[] = [];
  Pedidos: Pedido[] = [];

  constructor() {
    this.initProductosDB();
    this.initPedidosDB();
    this.initClientesDB();
  }

  // Guardar un nuevo pedido
  savePedido(pedido: Pedido) {
    // Validar que el pedido tenga la estructura adecuada
    if (!pedido._id || !pedido.cliente_id || !pedido.productos || pedido.productos.length === 0) {
      throw new Error('Datos incompletos para el pedido');
    }

    // Guardar el pedido en la base de datos
    return this.localDB1.put(pedido)
      .then((response: any) => {
        console.log('Pedido guardado con éxito:', response);
        return response;
      })
      .catch((error: any) => {
        console.error('Error al guardar el pedido:', error);
        throw error;
      });
  }

  // Inicialización de la base de datos de productos
  initProductosDB() {
    this.localDB = new PouchDB('productos');
    const remoteDB = new PouchDB('http://localhost:5984/productos', {
      fetch: (url: string | Request, opts: any) => {
        const login = 'nelyda';
        const password = '123456789';
        const token = btoa(login + ':' + password);
        opts.headers.set('Authorization', 'Basic ' + token);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB.sync(remoteDB, {
      live: true,
      retry: true
    });
  }

  // Inicialización de la base de datos de pedidos
  initPedidosDB() {
    this.localDB1 = new PouchDB('pedidos'); // Cambiado a 'pedidos' para coincidir con la base de datos
    const remoteDB = new PouchDB('http://localhost:5984/pedidos', {
      fetch: (url: string | Request, opts: any) => {
        const login = 'nelyda';
        const password = '123456789';
        const token = btoa(login + ':' + password);
        opts.headers.set('Authorization', 'Basic ' + token);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB1.sync(remoteDB, {
      live: true,
      retry: true
    });
  }

  // Inicialización de la base de datos de clientes
  initClientesDB() {
    this.localDB2 = new PouchDB('clientes'); // Cambiado a 'clientes' para coincidir con la base de datos
    const remoteDB = new PouchDB('http://localhost:5984/clientes', {
      fetch: (url: string | Request, opts: any) => {
        const login = 'nelyda';
        const password = '123456789';
        const token = btoa(login + ':' + password);
        opts.headers.set('Authorization', 'Basic ' + token);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB2.sync(remoteDB, {
      live: true,
      retry: true
    });
  }

  // Obtener todos los productos
  getAllProductos() {
    return this.localDB.allDocs({ include_docs: true })
      .then((docs: { rows: [] }) => {
        this.Productos = docs.rows.map((row: { doc?: any }) => row.doc);
        this.localDB.changes({
          live: true,
          since: 'now',
          include_docs: true
        }).on('change', (change: any) => {
          this.onDatabaseChangeProductos(change);
        });
        return this.Productos;
      });
  }

  // Obtener todos los pedidos
  getAllPedidos() {
    return this.localDB1.allDocs({ include_docs: true })
      .then((docs: { rows: [] }) => {
        this.Pedidos = docs.rows.map((row: { doc?: any }) => row.doc);
        this.localDB1.changes({
          live: true,
          since: 'now',
          include_docs: true
        }).on('change', (change: any) => {
          this.onDatabaseChangePedidos(change);
        });
        return this.Pedidos;
      });
  }

  // Obtener todos los clientes
  getAllClientes() {
    return this.localDB2.allDocs({ include_docs: true })
      .then((docs: { rows: [] }) => {
        this.Clientes = docs.rows.map((row: { doc?: any }) => row.doc);
        this.localDB2.changes({
          live: true,
          since: 'now',
          include_docs: true
        }).on('change', (change: any) => {
          this.onDatabaseChangeClientes(change);
        });
        return this.Clientes;
      });
  }

  // Manejar cambios en la base de datos de productos
  onDatabaseChangeProductos(change: any) {
    const index = this.Productos.findIndex(prod => prod._id === change.id);
    if (change.deleted) {
      if (index > -1) {
        this.Productos.splice(index, 1);
      }
    } else {
      if (index > -1) {
        this.Productos[index] = change.doc;
      } else {
        this.Productos.push(change.doc);
      }
    }
  }

  // Manejar cambios en la base de datos de pedidos
  onDatabaseChangePedidos(change: any) {
    const index = this.Pedidos.findIndex(ped => ped._id === change.id);
    if (change.deleted) {
      if (index > -1) {
        this.Pedidos.splice(index, 1);
      }
    } else {
      if (index > -1) {
        this.Pedidos[index] = change.doc;
      } else {
        this.Pedidos.push(change.doc);
      }
    }
  }

  // Manejar cambios en la base de datos de clientes
  onDatabaseChangeClientes(change: any) {
    const index = this.Clientes.findIndex(cli => cli._id === change.id);
    if (change.deleted) {
      if (index > -1) {
        this.Clientes.splice(index, 1);
      }
    } else {
      if (index > -1) {
        this.Clientes[index] = change.doc;
      } else {
        this.Clientes.push(change.doc);
      }
    }
  }

  // Guardar un nuevo producto
  saveProducto(producto: Producto) {
    const { _rev, ...productoSinRev } = producto;
    return this.localDB.post(productoSinRev);
  }

  // Eliminar un producto
  deleteProducto(id: string, rev: string) {
    return this.localDB.remove(id, rev);
  }

  // Actualizar un producto
  updateProducto(producto: Producto) {
    return this.localDB.put(producto);
  }
}
