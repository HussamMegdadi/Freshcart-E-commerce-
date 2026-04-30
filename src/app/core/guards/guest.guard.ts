import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  if (!localStorage.getItem('token')) return true;
  router.navigate(['/home']);
  return false;
};
