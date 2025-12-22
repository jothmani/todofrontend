import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from './../../app.constants';

export class HelloWorldBean{
  constructor(public message:string){

  }
}

@Injectable({
  providedIn: 'root'
})
export class WelcomeDataService {

  constructor(
    private http:HttpClient
  ) { }

  executeHellowWorldBeanService(){
    return this.http.get<HelloWorldBean>("http://localhost:8080/api/hello-world-bean");
  }

  executeHellowWorldBeanServiceWithPathVariable(name:string){
    let basicAuthHeaderString = this.createBasicAuthenticationHttpHeader();
    let headers = new HttpHeaders({
      Authorization: basicAuthHeaderString
    }
    )
    return this.http.get<HelloWorldBean>(`${API_URL}/api/hello-world-bean/path-variable/${name}`,{headers:headers}); 
  }

  createBasicAuthenticationHttpHeader(){
    let username = 'jothmani'
    let password = 'passothmani1'
    let basicAuthHeaderString = 'Basic' + window.btoa(username + ':' + password);
    return basicAuthHeaderString;
  }
}
