import { CanActivateFn } from '@angular/router';
import {inject} from "@angular/core";
import {HardcodedAuthenticationService} from "./hardcoded-authentication.service";
import {Router} from "@angular/router";

export const authGuard: CanActivateFn = (route, state) => {
  const hardcodedAuthenticationService = inject(HardcodedAuthenticationService);
  const router = inject(Router);

  let isLoggedIn : boolean =false;
  hardcodedAuthenticationService.isUserLoggedIn().subscribe({ next(response) { isLoggedIn = response } })

  // Or just try
  // hardcodedAuthenticationService.isUserLoggedIn().subscribe(response => isLoggedIn = response)

  if(isLoggedIn)
    return true;

  router.navigate(['login']);
  return false;
};
