import { Component, OnInit } from '@angular/core';
import { Pedido } from '../home/pedido';
import { Producto } from '../home/producto';
import { Cliente } from '../home/cliente';
import PouchDB from 'pouchdb';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-index',
  templateUrl: './index.page.html',
  styleUrls: ['./index.page.scss'],
})
export class IndexPage implements OnInit {

  localDB: any;
  localDB1: any;
  localDB2: any;

  Productos: Producto[] = []; // Inicializado como un array vacío
  Clientes: Cliente[] = []; // Corrección de la propiedad
  Pedidos: Pedido[] = []; // Corrección de la propiedad

  token = "";
  password = "";
  roles: string[] = []; // Almacena los roles del usuario
  username: string = ''; // Nueva propiedad para el nombre de usuario

  constructor(private route: ActivatedRoute, private navCtrl: NavController) { }

  initDB() {
    this.localDB = new PouchDB('producto');
    const remoteDB = new PouchDB('http://' + this.token + ':' + this.password + '@localhost:5984/productos', {
      fetch: (url: string | Request, opts: any) => {
        const login = 'nelyda';
        const password = '123456789';
        const token = btoa(login + ":" + password);
        opts.headers.set('Authorization', 'Basic ' + token);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB.sync(remoteDB, {
      live: true,
      retry: true
    });
  }

  initDB2() {
    this.localDB1 = new PouchDB('pedidos');
    const remoteDB = new PouchDB('http://' + this.token + ':' + this.password + '@localhost:5984/pedidos', {
      fetch: (url: string | Request, opts: any) => {
        const login = 'nelyda';
        const password = '123456789';
        const token = btoa(login + ":" + password);
        opts.headers.set('Authorization', 'Basic ' + token);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB1.sync(remoteDB, {
      live: true,
      retry: true
    });
  }

  initDB3() {
    this.localDB2 = new PouchDB('clientes');
    const remoteDB = new PouchDB('http://' + this.token + ':' + this.password + '@localhost:5984/clientes', {
      fetch: (url: string | Request, opts: any) => {
        const login = 'nelyda';
        const password = '123456789';
        const token = btoa(login + ":" + password);
        opts.headers.set('Authorization', 'Basic ' + token);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB2.sync(remoteDB, {
      live: true,
      retry: true
    });
  }

  ngOnInit() {
    this.usuario(); // Asegúrate de llamar a usuario aquí para obtener los tokens
    this.initDB();
    this.initDB2();
    this.initDB3();
  }

  usuario() {
    const token = this.route.snapshot.paramMap.get('token');
    const password = this.route.snapshot.paramMap.get('password');
    console.log(token);
    console.log(password);
    this.token = token || ''; // Manejo de null
    this.password = password || ''; // Manejo de null
    // Simulación de roles del usuario y nombre
    this.roles = this.getUserRoles(); // Implementa esta función para obtener roles del usuario
    this.username = this.getUserName(); // Obtener el nombre del usuario
  }

  getUserRoles(): string[] {
    // Aquí puedes hacer una llamada a la base de datos para obtener los roles del usuario
    return ["admin"]; // Cambia esto según la respuesta de la base de datos
  }

  getUserName(): string {
    // Aquí puedes hacer una llamada a la base de datos para obtener el nombre del usuario
    return "Nombre del Usuario"; // Cambia esto según tu lógica para obtener el nombre real
  }

  isAdmin(): boolean {
    const role = localStorage.getItem('role');
    return role === 'admin';
  }

  

  // Funciones para cargar datos
  productos() {
    this.getAllProductos();
  }

  clientes() {
    this.getAllClientes();
  }

  pedidos() {
    this.getAllPedidos();
  }

  getAllProductos() {
    if (!this.Productos.length) { // Cambiado para verificar longitud
      return this.localDB.allDocs({ include_docs: true })
        .then((docs: { rows: any[] }) => {
          console.log(docs);
          this.Productos = docs.rows.map((row: { doc?: any }) => row.doc);

          this.localDB.changes({
            live: true,
            since: 'now',
            include_docs: true
          }).on('change', (change: string) => {
            this.onDatabaseChange(change);
            console.log(change);
          });

          // Redirige a la página de productos después de cargar los datos
          this.navCtrl.navigateForward('/productos');
          return this.Productos;
        })
        .catch((error: any) => {
          console.log(error);
        });
    } else {
      this.navCtrl.navigateForward('/productos'); // Redirigir directamente
      return Promise.resolve(this.Productos);
    }
  }

  onDatabaseChange(change: string) {
    console.log('Cambios en la base de datos', change);
  }

  getAllPedidos() {
    if (!this.Pedidos.length) { // Cambiado para verificar longitud
      return this.localDB1.allDocs({ include_docs: true })
        .then((docs: { rows: any[] }) => {
          console.log(docs);
          this.Pedidos = docs.rows.map((row: { doc?: any }) => row.doc);
          this.localDB1.changes({
            live: true,
            since: 'now',
            include_docs: true
          }).on('change', (change: string) => {
            this.onDatabaseChange1(change);
            console.log(change);
          });
          return this.Pedidos;
        });
    } else {
      this.navCtrl.navigateForward('/pedidos');
      return Promise.resolve(this.Pedidos);
    }
  }

  onDatabaseChange1(change: string) {
    console.log('Cambios en la base de datos de pedidos', change);
  }

  getAllClientes() {
    if (!this.Clientes.length) { // Cambiado para verificar longitud
      return this.localDB2.allDocs({ include_docs: true })
        .then((docs: { rows: any[] }) => {
          console.log(docs);
          this.Clientes = docs.rows.map((row: { doc?: any }) => row.doc);
          this.localDB2.changes({
            live: true,
            since: 'now',
            include_docs: true
          }).on('change', (change: string) => {
            this.onDatabaseChange2(change);
            console.log(change);
          });
          return this.Clientes;
        });
    } else {
      this.navCtrl.navigateForward('/clientes');
      return Promise.resolve(this.Clientes);
    }
  }

  onDatabaseChange2(change: string) {
    console.log('Cambios en la base de datos de clientes', change);
  }
}
