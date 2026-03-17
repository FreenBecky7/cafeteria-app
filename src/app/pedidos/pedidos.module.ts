import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PedidosPageRoutingModule } from './pedidos-routing.module'; // Cambiado a PedidosPageRoutingModule

import { PedidosPage } from './pedidos.page'; // Cambiado a PedidosPage

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PedidosPageRoutingModule // Cambiado a PedidosPageRoutingModule
  ],
  declarations: [PedidosPage] // Cambiado a PedidosPage
})
export class PedidosPageModule {} // Cambiado a PedidosPageModule
