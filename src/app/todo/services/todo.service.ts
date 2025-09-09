import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  http = inject(HttpClient);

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

  // TODO replace with a get request
  todos: Observable<Todo[]> = this.getTodos();

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${environment.apiUrl}/todo`);
  }

  addTodo(title: string) {
    const todo = {
      title: title,
      completed: false,
    };
    return this.http.post(`${environment.apiUrl}/todo`, todo);
  }

  updateTodo(updatedTodo: Todo) {
    return this.http.put(`${environment.apiUrl}/todo/${updatedTodo.id}`, updatedTodo);
  }
}
