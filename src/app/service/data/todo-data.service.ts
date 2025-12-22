import { API_URL } from './../../app.constants';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Todo } from 'src/app/list-todos/list-todos.component';

export const TOKEN = 'token'
export const AUTHENTICATED_USER = 'authenticatedUser'

@Injectable({
  providedIn: 'root'
})
export class TodoDataService {

  constructor(
    private http:HttpClient
  ) { }
  
  retrieveTodo(username: string, id: number) {
    return this.http.get<Todo>(`${API_URL}/api/users/${username}/todos/${id}`);
  }

  retrieveAllTodos(username: string) {
    return this.http.get<Todo[]>(`${API_URL}/api/users/${username}/todos`);
  }

  deleteTodoById(username:string, todo_id:number){
    return this.http.delete(`${API_URL}/api/users/${username}/todos/${todo_id}`);
  }
 
  createTodo(username:string,todo:Todo){
    return this.http.post(`${API_URL}/api/users/${username}/todos`,todo);
  }

  updateTodo(username:string,todo_id:number,todo:Todo){
    return this.http.put(`${API_URL}/api/users/${username}/todos/${todo_id}`,todo);
  }

}


