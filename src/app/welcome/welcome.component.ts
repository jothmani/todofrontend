import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import { WelcomeDataService } from '../service/data/welcome-data.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})

// RouterActivated
export class WelcomeComponent implements OnInit {
  message = "Welcome some message"
  name = ''
  messageReturned : any
  welcomeMessageFromService : string | undefined

  //ActivatedRoute
  constructor(
    private route:ActivatedRoute,
    private service:WelcomeDataService ) {}
  appTitle = "todo";

  ngOnInit(): void {
    console.log(this.message)
    this.name = this.route.snapshot.params['name']
    console.log('welcome Mr '+this.name)
  }

  

/*

getWelcomeMessage(){
    // console.log(this.service.executeHellowWorldBeanService().subscribe(messageReturned => this.messageReturned = messageReturned));
    console.log(this.service.executeHellowWorldBeanService().subscribe(
      response => this.handleSuccessfulResponse(response)
      error => this.welcomeMessageFromService = error.message
      
      
    ));

    console.log("Last Line of getWelcomeNessage");
 }

 */

 getWelcomeMessage(){
    // console.log(this.service.executeHellowWorldBeanService().subscribe(messageReturned => this.messageReturned = messageReturned));
    /*
    console.log(this.service.executeHellowWorldBeanService().subscribe(
      response => this.handleSuccessfulResponse(response),
      error => this.handleErrorResponse(error)
    ));
    */
     this.service.executeHellowWorldBeanService().subscribe({
        next: value => this.handleSuccessfulResponse(value),
        error: err => this.handleErrorResponse(err),
        complete: () => console.log('Complete callback') // This will not execute if an error occurs
      });

    console.log("Last Line of getWelcomeNessage");
 }

  getWelcomeMessageWithParameter(){
     this.service.executeHellowWorldBeanServiceWithPathVariable(this.name).subscribe({
        next: value => this.handleSuccessfulResponse(value),
        error: err => this.handleErrorResponse(err),
        complete: () => console.log('Complete callback') // This will not execute if an error occurs
      });

    console.log("Last Line of getWelcomeNessage");
 }


 handleSuccessfulResponse(response:any){
  this.welcomeMessageFromService = response.message;
  console.log(response.message);
 }

handleErrorResponse(error:any){
 this.welcomeMessageFromService = error.error.message;
  console.log(error.error.message);
}
  
}
