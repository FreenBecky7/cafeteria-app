import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import PouchDB from 'pouchdb';
import { Pedido } from '../home/pedido';
import { Cliente } from '../home/cliente';
import { Producto } from '../home/producto';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
})
export class PedidosPage implements OnInit {
  localDB: any;
  Pedido: Pedido[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.initDB();
    this.PedidoAll();
  }

  initDB() {
    this.localDB = new PouchDB('pedidos');
  }

  PedidoAll() {
    this.localDB
      .allDocs({ include_docs: true })
      .then((docs: { rows: any[] }) => {
        this.Pedido = docs.rows.map((row: { doc: Pedido }) => row.doc);
        this.cdr.detectChanges();
      })
      .catch((error: any) => {
        console.error('Error al obtener pedidos:', error);
      });
  }

  marcarComoEntregado(pedido: Pedido) {
    pedido.status = 'Entregado';
    this.localDB
      .put(pedido)
      .then(() => {
        this.PedidoAll();
      })
      .catch((error: any) => {
        console.error('Error al marcar pedido como entregado:', error);
      });
  }
}
