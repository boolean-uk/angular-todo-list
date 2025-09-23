import {Injectable} from '@angular/core';
import {Todo} from '../models/todo';
import {HttpClient} from "@angular/common/http";
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private _apiUrl = 'https://boolean-uk-api-server.fly.dev/patrycioss';
  private _todoId = 1;

  todos = new BehaviorSubject<Todo[]>([]);

  constructor(
    private readonly _httpClient: HttpClient,
  ) {
    this._httpClient.get<Todo[]>(`${this._apiUrl}/todo`).subscribe(
      todos => this.todos.next(todos),
    );
  }

  addTodo(title: string) {
    const todo = {
      id: this._todoId++,
      title: title,
      completed: false,
    };
    this._httpClient.post<Todo>(`${this._apiUrl}/todo`, {
      "title": title
    }).subscribe(() => {
      this.todos.next([...this.todos.value, todo]);
    });
  }

  updateTodo(updatedTodo: Todo) {
    this._httpClient.put<Todo>(`${this._apiUrl}/todo/${updatedTodo.id}`, {
      "title": updatedTodo.title,
      "completed": updatedTodo.completed,
    }).subscribe((_) => {
      const current = this.todos.value;
      current.forEach(todo => {
        if (todo.id === updatedTodo.id) {
          todo.completed = updatedTodo.completed;
          todo.title = updatedTodo.title;
          return;
        }
      });
      this.todos.next(current);
    });
  }
}
