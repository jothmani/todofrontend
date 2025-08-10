import { Component, OnInit } from '@angular/core';
import { TodoDataService } from '../service/data/todo-data.service';
import { Todo } from '../list-todos/list-todos.component';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgIf, DatePipe } from '@angular/common';


@Component({
  standalone: true,
  selector: 'app-todo',
  imports: [FormsModule,CommonModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})

export class TodoComponent implements OnInit{
   
  id: number = 0;
  todo: Todo = new Todo(this.id, '', false, new Date());


constructor(
    private service: TodoDataService,
    private route: ActivatedRoute,
    private router: Router
  ) { }


   ngOnInit() {

    this.id = this.route.snapshot.params['id'];

    this.todo = new Todo(this.id, '', false, new Date());

    if (this.id != -1) {
      this.service.retrieveTodo('jothmani', this.id)
        .subscribe(
          data => this.todo = data
        )
    }
  }

/*  this.service.deleteTodoById("jothmani",todo_id).subscribe(
      response => {
        this.message = `Delete Todo with Id ${todo_id} is successfully done!`
        this.retrieveTodos();
        console.log(response)
      }
    ) */

  saveTodo(){
    if(this.todo.id==-1){
      // create Todo
      this.service.createTodo('jothmani', this.todo).subscribe(
        data => {
          console.log(data)
          this.router.navigate(['/todos']);
        }
      )
    }else{
      this.service.updateTodo('jothmani', this.id, this.todo).subscribe(
        data => {
          console.log(data)
          this.router.navigate(['/todos']);
        }
      )
    }

    
  }
}
