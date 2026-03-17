import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PedidoPage } from './pedido.page'; // Asegúrate de que la ruta sea correcta
import { FormsModule } from '@angular/forms';
import { PedidoPageRoutingModule } from './pedido-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    PedidoPageRoutingModule
  ],
  declarations: [PedidoPage], // Declaramos el componente correcto
})
export class PedidoPageModule { }
