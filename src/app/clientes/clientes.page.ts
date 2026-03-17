import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import PouchDB from 'pouchdb';
import { Cliente } from '../home/cliente';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
})
export class ClientesPage implements OnInit {
  localDB2: any;
  Cliente: Cliente[] = []; // Arreglo de clientes usando la interfaz
  nuevoCliente: Cliente = { _id: '', nombre: '', telefono: '', matricula: '', email: '', cliente_id: '' }; // Inicialización
  isModalOpen = false; // Controla la apertura del modal
  isEditing = false; // Indica si se está editando un cliente
  searchTerm: string = ''; // Término de búsqueda
  searchResult: Cliente | null = null; // Resultado de la búsqueda

  private login = 'nelyda';
  private password = '123456789';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.initDB3();
    this.ClienteAll();
  }

  initDB3() {
    this.localDB2 = new PouchDB('cliente');
    const remoteDB = new PouchDB(`http://${this.login}:${this.password}@localhost:5984/clientes`, {
      fetch: (url: string | Request, opts: any) => {
        const token = btoa(`${this.login}:${this.password}`);
        opts.headers.set('Authorization', `Basic ${token}`);
        return PouchDB.fetch(url, opts);
      }
    });
    this.localDB2.sync(remoteDB, { live: true, retry: true });
  }

  ClienteAll() {
    if (!this.Cliente.length) {
      this.localDB2.allDocs({ include_docs: true })
        .then((docs: { rows: any[] }) => {
          this.Cliente = docs.rows.map((row: { doc: Cliente }) => row.doc);

          this.localDB2.changes({
            live: true,
            since: 'now',
            include_docs: true
          }).on('change', (change: any) => {
            this.onDatabaseChange2(change);
          });
          
          this.cdr.detectChanges();
        })
        .catch((error: any) => {
          console.error('Error al obtener clientes:', error);
        });
    }
  }

  onDatabaseChange2(change: any) {
    const changedDoc = change.doc;
    const index = this.Cliente.findIndex((doc: Cliente) => doc._id === changedDoc._id);

    if (change.deleted) {
      if (index > -1) {
        this.Cliente.splice(index, 1);
      }
    } else {
      if (index > -1) {
        this.Cliente[index] = changedDoc;
      } else {
        this.Cliente.push(changedDoc);
      }
    }

    this.cdr.detectChanges();
  }

  abrirModal() {
    this.isModalOpen = true;
    this.nuevoCliente = { _id: uuidv4(), nombre: '', telefono: '', matricula: '', email: '', cliente_id: uuidv4() };
    this.isEditing = false;
  }

  cerrarModal() {
    this.isModalOpen = false;
    this.nuevoCliente = { _id: '', nombre: '', telefono: '', matricula: '', email: '', cliente_id: '' };
  }

  registrarCliente() {
    const clienteExistente = this.Cliente.find(cliente =>
      cliente.matricula === this.nuevoCliente.matricula || cliente.nombre === this.nuevoCliente.nombre
    );

    if (clienteExistente) {
      this.nuevoCliente.cliente_id = clienteExistente.cliente_id;
    } else {
      this.nuevoCliente.cliente_id = uuidv4();
    }

    this.nuevoCliente._id = uuidv4();

    this.localDB2.put(this.nuevoCliente)
      .then(() => {
        console.log('Cliente registrado:', this.nuevoCliente);
        this.cerrarModal();
      })
      .catch((error: any) => {
        console.error('Error al registrar cliente:', error);
      });
  }

  editarCliente(cliente: Cliente) {
    this.isModalOpen = true;
    this.isEditing = true;
    this.nuevoCliente = { ...cliente };
  }

  actualizarCliente() {
    this.localDB2.put(this.nuevoCliente)
      .then(() => {
        console.log('Cliente actualizado:', this.nuevoCliente);
        this.cerrarModal();
      })
      .catch((error: any) => {
        console.error('Error al actualizar cliente:', error);
      });
  }

  borrarCliente(clienteId: string) {
    this.localDB2.get(clienteId)
      .then((doc: Cliente) => {
        return this.localDB2.remove(doc);
      })
      .then(() => {
        console.log('Cliente borrado con ID:', clienteId);
      })
      .catch((error: any) => {
        console.error('Error al borrar cliente:', error);
      });
  }

  // Método para buscar un cliente por nombre o matrícula
  buscarCliente() {
    if (this.searchTerm.trim()) {
      const searchTermLower = this.searchTerm.toLowerCase();
      this.searchResult = this.Cliente.find(cliente => 
        cliente.nombre.toLowerCase().includes(searchTermLower) || 
        cliente.matricula.toLowerCase().includes(searchTermLower)
      ) || null;

      if (this.searchResult) {
        console.log("Cliente encontrado:", this.searchResult);
      } else {
        console.log("Cliente no encontrado.");
      }
    } else {
      console.log("Por favor, introduce un término de búsqueda.");
      this.searchResult = null;
    }
  }
}
