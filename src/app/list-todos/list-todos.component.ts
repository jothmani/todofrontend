import {Component, OnInit} from '@angular/core';
import { TodoDataService } from '../service/data/todo-data.service';
import { ActivatedRoute, Router } from '@angular/router';

export class Todo {
  constructor(public id:number, public description:string, public done:boolean, public targetDate:Date ) {
  }
}

@Component({
  selector: 'app-list-todos',
  templateUrl: './list-todos.component.html',
  styleUrls: ['./list-todos.component.css']
})
export class ListTodosComponent implements OnInit{

  todos: Todo[] = [];
  message:string = '';

  constructor(
    private router:Router,
    private service:TodoDataService ) {}


ngOnInit(): void {
    this.retrieveTodos();
  }


  retrieveTodos(){
    console.log(" ==> 1 Jed I am showing the response in list-todos.component retrieveTodos() ")
    this.service.retrieveAllTodos("jothmani").subscribe(
      response => {
          this.todos = response.map(item => ({
          id: item.id,
          description: item.description,
          done: item.done,
          targetDate: item.targetDate
        }));
        console.log(" ==> 2 Jed I am showing the response in list-todos.component retrieveTodos() ")
      }
    );
  }


  addTodo(){
    console.log("00 ==> Jed I am insidde add to do ")
    this.router.navigate(['todos',-1]);
  }

  deleteTodo(todo_id:number){
    this.service.deleteTodoById("jothmani",todo_id).subscribe(
      response => {
        this.message = `Delete Todo with Id ${todo_id} is successfully done!`;
        console.log("00 ==> Jed I am showing the response in list-todos.component deleteTodo() = ")
        this.retrieveTodos();
        console.log("11 ==> Jed I am showing the response in list-todos.component deleteTodo() = "+response)
      }
    )
    console.log("delete Todo")
  }

  editTodo(todo_id:number){
    console.log("Show Edit");
    this.router.navigate(['todos',todo_id]);
  }

}
