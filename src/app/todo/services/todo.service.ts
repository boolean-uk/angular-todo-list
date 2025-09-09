import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { firstValueFrom, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private http = inject(HttpClient);

  getTodos(): Observable<Todo[]> { 
    return this.http.get<Todo[]>(`${environment.apiUrl}`);
  }

  async addTodo(title: string): Promise<any> {
    const todo = { title };
    return await firstValueFrom(this.http.post(`${environment.apiUrl}`, todo));
  }

  updateTodo(updatedTodo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${environment.apiUrl}/${updatedTodo.id}`, updatedTodo);
  }
}
