import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexPage } from './index.user.page';
import { RoleGuard } from 'src/app/guards/role.guard';  // Ruta correcta


const routes: Routes = [
  {
    path: '',
    component: IndexPage,
    canActivate: [RoleGuard],  // Aplica el guard aquí
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IndexUserPageRoutingModule {}
