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

/*
  todos = [
    new Todo(1,'Learn to dance',false, new Date()),
    new Todo(2,'Image changing',false, new Date()),
    new Todo(3,'Become an expert in angular',false, new Date()),
    new Todo(4,'orn to succeed',false, new Date())
  ]
    */
   todos: Todo[] = [];
   message:string = '';


  constructor(
    //private route:ActivatedRoute,
    private router:Router,
    private service:TodoDataService ) {}


ngOnInit(): void {
   /*  this.service.retrieveAllTodos("jothmart").subscribe(
      response => {
          this.todos = response.map(item => ({
          id: item.id,
          description: item.description,
          done: item.done,
          targetDate: item.targetDate
        }));
      }
    ); */
    this.retrieveTodos();
  }


  retrieveTodos(){
    this.service.retrieveAllTodos("jothmart").subscribe(
      response => {
          this.todos = response.map(item => ({
          id: item.id,
          description: item.description,
          done: item.done,
          targetDate: item.targetDate
        }));
      }
    );
  }


  addTodo(){
    this.router.navigate(['todos',-1]);
  }

  deleteTodo(todo_id:number){
    this.service.deleteTodoById("jothmani",todo_id).subscribe(
      response => {
        this.message = `Delete Todo with Id ${todo_id} is successfully done!`
        this.retrieveTodos();
        console.log(response)
      }
    )
    console.log("delete Todo")
  }

  editTodo(todo_id:number){
    console.log("Show Edit");
    this.router.navigate(['todos',todo_id]);
  }

}
