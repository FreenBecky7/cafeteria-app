import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { IndexUserPageRoutingModule } from './index.user-routing.module';
import { IndexPage } from './index.user.page'; // Cambiado para usar el nombre correcto

@NgModule({
  declarations: [IndexPage], // Cambiado a IndexPage
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IndexUserPageRoutingModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // Agregado para manejar componentes personalizados
})
export class IndexUserPageModule {}
