import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-index-user',
  templateUrl: './index.user.page.html',
  styleUrls: ['./index.user.page.scss'],
})
export class IndexPage implements OnInit { // Cambiado para exportar IndexPage
  constructor() {}

  ngOnInit() {}

  productos() {
    console.log('Navegando a productos...');
    // Lógica para navegar a la página de productos
  }
}
