import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { WelcomeComponent } from './welcome/welcome.component';
import { FooterComponent } from './footer/footer.component';
//import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./login/login.component";
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { ErrorComponent } from './error/error.component';
import { ListTodosComponent } from './list-todos/list-todos.component';
import { MenuComponent } from './menu/menu.component';
import { LogoutComponent } from './logout/logout.component';
import { HttpClientModule } from "@angular/common/http";
import { FormsModule } from '@angular/forms';

//const routes: Routes = [];

@NgModule({
    declarations: [
        AppComponent,
        WelcomeComponent,
        FooterComponent,
        ErrorComponent,
        ListTodosComponent,
        MenuComponent,
        LogoutComponent
       // TodoComponent
    ],
    imports: [
      CommonModule,
      BrowserModule,
      // FormsModule,
     // RouterModule.forRoot(routes),
      LoginComponent,
      AppRoutingModule,
      HttpClientModule
    ],
    providers: [],
    bootstrap: [AppComponent]
})

export class AppModule {


}
