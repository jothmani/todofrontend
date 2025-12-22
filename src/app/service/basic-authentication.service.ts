import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { API_URL } from '../app.constants';

export const TOKEN = 'token'
export const AUTHENTICATED_USER = 'authenticatedUser'

@Injectable({
  providedIn: 'root'
})
export class BasicAuthenticationService {

  constructor(private http:HttpClient) { }

  private isLoggedIn = new BehaviorSubject<boolean>(false);

   executeAuthenticationService(username: string, password: string) {

    let basicAuthHeaderString = 'Basic ' + window.btoa(username + ':' + password);

    let header = new HttpHeaders({
      Authorization: basicAuthHeaderString
    })

     return this.http.get<AuthenticationBean>(
      `${API_URL}/api/basic-auth`,
      { headers:header, withCredentials:true }).pipe(
        map(
          data => {
            sessionStorage.setItem(AUTHENTICATED_USER, username);
            sessionStorage.setItem(TOKEN, basicAuthHeaderString);
            return data;
          }
        )
      ); 
  }

  logout(){
    sessionStorage.removeItem(AUTHENTICATED_USER)
    sessionStorage.removeItem(TOKEN)
  }

  getAuthenticatedUser(){
    return sessionStorage.getItem(AUTHENTICATED_USER);
  }

  getAuthenticatedToken(){
    if (this.getAuthenticatedUser()!=null)
      return sessionStorage.getItem(TOKEN);
    return null;
  }

  isUserLoggedIn():Observable<boolean>{
    let user = this.getAuthenticatedUser();
    if(user===null)
      this.isLoggedIn.next(false)
    else
      this.isLoggedIn.next(true)
    return this.isLoggedIn.asObservable();
  }
}

export class AuthenticationBean{
  constructor (public message:string){
  }
}
