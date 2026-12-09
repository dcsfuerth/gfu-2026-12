import { CanActivateFn } from '@angular/router';

export const bookGuard: CanActivateFn = (route, state) => {
  // console.log('bookGuard', route, state);
  // return state.url !== '/book/1234567890';
  return true;
};
