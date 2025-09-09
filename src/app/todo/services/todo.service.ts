import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  http = inject(HttpClient);


  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${environment.apiUrl}/jonavano/todo`);
  }

  addTodo(title: string) {
    const todo: Partial<Todo> = {
      title: title,
    };
    return this.http.post(`${environment.apiUrl}/jonavano/todo`, todo);
    
  }

  updateTodo(updatedTodo: Todo) {
    console.log("updateTodo called");
    return this.http.put(
      `${environment.apiUrl}/jonavano/todo/${updatedTodo.id}`, 
      updatedTodo);
    
  }
}
