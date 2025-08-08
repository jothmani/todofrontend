import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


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
    console.log("### Service == Get welcome message 1");
    return this.http.get<HelloWorldBean>("http://localhost:8080/api/hello-world-bean");
    console.log("### Service == Get welcome message 2");
    //console.log("Hello World Bean Service");
  }

    executeHellowWorldBeanServiceWithPathVariable(name:string){
    console.log("### Service == Get welcome message 1");
    return this.http.get<HelloWorldBean>(`http://localhost:8080/api/hello-world-bean/path-variable/${name}`);
    console.log("### Service == Get welcome message 2");
    //console.log("Hello World Bean Service");
  }
}
