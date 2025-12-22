import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BasicAuthenticationService } from '../basic-authentication.service';

@Injectable({
  providedIn: 'root'
})
export class HttpIntercepterBasicAuthService implements HttpInterceptor{

constructor(private basicAuthenticationService:BasicAuthenticationService) { }

 intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {


    let basicAuthHeaderString = this.basicAuthenticationService.getAuthenticatedToken();
    let username = this.basicAuthenticationService.getAuthenticatedUser();


console.log('############ Jed I am in Intercept Method !! ###########')

        // Get username and password from your auth service
       // const currentUser = { username: 'jothmani', password: 'passothmani1' }; // Example static credentials

        if (basicAuthHeaderString && username) {
            request = request.clone({
                withCredentials: true,
                setHeaders: {
                    Authorization: basicAuthHeaderString,
                }
            });
        }

        return next.handle(request);
    }








/* 
  
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {


  console.log('############ Jed I am in Intercept Method !! ###########')

    let username = 'jothmani'
    let password = 'passothmani1'
    let basicAuthHeaderString = 'Basic' + window.btoa(username + ':' + password);

    req = req.clone({
      setHeaders : {
        Authorization : basicAuthHeaderString
      }
    })
    return next.handle(req);
   // throw new Error('Method not implemented.');
  } */



}
