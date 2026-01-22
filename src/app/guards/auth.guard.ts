import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';

// TODO: Import your AppStore once implemented
// import { AppStore } from '@store';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  // TODO: Inject store and check isLoggedIn
  // const store = inject(AppStore);
  // if (store.isLoggedIn()) {
  //   return true;
  // }
  // return router.createUrlTree(['/login']);

  // Temporary: always allow access (remove when store is implemented)
  console.log('TODO: Implement auth guard with store.isLoggedIn()');
  return true;
};
