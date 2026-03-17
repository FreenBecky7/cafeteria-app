import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PedidoPage } from './pedido.page'; // Cambia CrearPedidoPage por PedidoPage


const routes: Routes = [
  {
    path: '',
    component: PedidoPage, // Cambiar aquí
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PedidoPageRoutingModule {}
