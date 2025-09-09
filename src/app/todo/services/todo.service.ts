import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  http = inject(HttpClient)

  getAllTodo(): Observable<Todo[]> {
    console.log("GET ALL" + this.http.get<Todo[]>(`${environment.apiUrl}/todo`))
    return this.http.get<Todo[]>(`${environment.apiUrl}/todo`);
  }

  addTodo(title: string): Observable<Todo> {
    return this.http.post<Todo>(`${environment.apiUrl}/todo`, {title});
  }

  updateTodo(todo: Todo): Observable<Todo> {
    console.log("PUT" , this.http.put<Todo>(`${environment.apiUrl}/todo/${todo.id}`, todo.title));
    return this.http.put<Todo>(`${environment.apiUrl}/todo/${todo.id}`, !todo.completed);
  }

  getTodo(id: string | null): Observable<Todo | undefined> {
    return this.http.get<Todo>(`${environment.apiUrl}/todo/${id}`);
  }
}
