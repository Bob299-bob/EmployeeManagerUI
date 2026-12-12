import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const userRole = authService.getRole();
  const allowedRoles = route.data['roles'] as string[] | undefined;

  console.log('Current User Role:', userRole);
  console.log('Allowed Roles:', allowedRoles);

  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  if (!allowedRoles || !userRole || !allowedRoles.includes(userRole)) {
    return router.createUrlTree(['/login']);
  }

  return true;
};
