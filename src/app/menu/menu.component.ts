import {Component, OnInit} from '@angular/core';
import {HardcodedAuthenticationService} from "../service/hardcoded-authentication.service";
import {Router} from "@angular/router";
import { Observable } from 'rxjs';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  isLoggedIn:boolean = false;

 // isLoggedIn$!: Observable<boolean>;                  // {1}

  constructor(private hardcodedAuthenticationService:HardcodedAuthenticationService) {
  }


  ngOnInit(): void {


   //   this.isLoggedIn$ = this.hardcodedAuthenticationService.isUserLoggedIn(); // {2}


    this.hardcodedAuthenticationService.isUserLoggedIn().subscribe({
      next:(res) => {
        this.isLoggedIn = res;
        console.log('got value ' + res);
    },
      error: (err) => {
      console.error('something wrong occurred: ' + err);
    },
      complete: () => {
      console.log('done');
    }
  });


   /* this.hardcodedAuthenticationService.isUserLoggedIn().subscribe({
      next:response=>{this.isLoggedIn = response;
      console.log("This is the value of loggedIn: "+this.isLoggedIn)},
      error:error => console.log(error)
    });*/
  }
/*  ngOnInit(): void {
    var x =  this.hardcodedAuthenticationService.isUserLoggedIn().subscribe({
      next:response=>console.log(response),
      error:error => console.log(error)
    });
  }*/

  /*ngOnInit(): void {
    this.isUserLoggedIn = this.hardcodedAuthenticationService.isUserLoggedIn();
  }
*/

  /*ngOnInit(): void {
    this.subscription =  this.hardcodedAuthenticationService.isUserLoggedIn().subscribe((data:boolean) => {this.isLoggedIn = data} );

    // this.subscription = this.hardcodedAuthenticationService.isLoggedIn$.subscribe(isLoggedIn => this.isLoggedIn = isLoggedIn);
  }*/

}
