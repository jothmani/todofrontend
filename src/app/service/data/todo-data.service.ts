import { API_URL } from './../../app.constants';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Todo } from 'src/app/list-todos/list-todos.component';

@Injectable({
  providedIn: 'root'
})
export class TodoDataService {

  constructor(
    private http:HttpClient
  ) { }
  
  retrieveTodo(username: string, id: number) {
    return this.http.get<Todo>(`${API_URL}/users/${username}/todos/${id}`);
  }

  retrieveAllTodos(username:string){
    console.log("### Service == Get welcome message 1");
    return this.http.get<Todo[]>(`http://localhost:8080/users/${username}/todos`);
    console.log("### Service == Get welcome message 2");
    //console.log("Hello World Bean Service");
  }

  deleteTodoById(username:string, todo_id:number){
    console.log("### Service == Get welcome message 1");
    return this.http.delete(`http://localhost:8080/users/${username}/todos/${todo_id}`);
    console.log("### Service == Get welcome message 2");
  }
 
  createTodo(username:string,todo:Todo){
    return this.http.post(`http://localhost:8080/users/${username}/todos`,todo);
  }

  updateTodo(username:string,todo_id:number,todo:Todo){
    return this.http.put(`http://localhost:8080/users/${username}/todos/${todo_id}`,todo);
  }

  /* updateTodo(username:string,todo_id:number,todo:Todo){
    return this.http.put(`http://localhost:8080/users/${username}/todos/${todo_id}`,todo);
  } */
    
}


