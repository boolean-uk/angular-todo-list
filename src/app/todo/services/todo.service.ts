import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment/environment';


@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private http = inject(HttpClient);

  private todoId = 1;
  private todoList: Todo[] = [
    {
      id: this.todoId++,
      title: 'serve the app',
      completed: true,
    },
    {
      id: this.todoId++,
      title: 'familiarise yourself with the codebase',
      completed: false,
    },
    {
      id: this.todoId++,
      title: 'start talking to the api',
      completed: false,
    },
  ];

  public getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${environment.api}`);
  }

  public addTodo(title: string): Observable<Todo> {
    return this.http.post<Todo>(`${environment.api}`, { title });
  }

  public updateTodo(t: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${environment.api}/${t.id}`, t)
  }
}
