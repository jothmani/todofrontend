import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HardcodedAuthenticationService {

  constructor() { }

  private isLoggedIn = new BehaviorSubject<boolean>(false);

  authenticate(username:string ,password:string){
    console.log("Before "+this.isUserLoggedIn())
    if (username === 'jothmani' && password === 'dummy'){
      sessionStorage.setItem('authenticatedUser',username);
      return true;
    }
    return false;
  }

  logout(){
    sessionStorage.removeItem("authenticatedUser")
  }

  isUserLoggedIn():Observable<boolean>{
    let user = sessionStorage.getItem("authenticatedUser");
    if(user===null)
      this.isLoggedIn.next(false)
    else
      this.isLoggedIn.next(true)
    return this.isLoggedIn.asObservable();
  }

}
