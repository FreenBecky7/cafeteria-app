import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const role = localStorage.getItem('role');
    if (role === 'admin') {
      return true;  // Permite acceso a la página
    } else if (role === 'user') {
      return true;  // Permite acceso a la página
    } else {
      this.router.navigate(['/login']);  // Redirige al login si no tiene el rol
      return false;
    }
  }
}
