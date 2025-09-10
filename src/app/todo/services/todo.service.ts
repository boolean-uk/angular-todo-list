import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {

  api = 'https://boolean-uk-api-server.fly.dev/598115'
  http = inject(HttpClient);
  // TODO replace with a get request
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  public todos$: Observable<Todo[]> = this.todosSubject.asObservable();

  constructor() {
    this.refreshTodos();
  }

  public addTodo(title: string): Observable<Todo> {
    // TODO: replace with a POST request
    const todo = {
      title: title
    };
    const response = this.http.post<Todo>(`${this.api}/todo`, todo);
    return response;
  }

    updateTodo(updatedTodo: Todo): Observable<Todo> {
    // TODO: replace with a PUT request
    return this.http.put<Todo>(`${this.api}/todo/${updatedTodo.id}`, updatedTodo);
  }

    refreshTodos() : void {
      this.http.get<Todo[]>(`${this.api}/todo`).subscribe((todos) => {
      this.todosSubject.next(todos);
    });
  }

}
