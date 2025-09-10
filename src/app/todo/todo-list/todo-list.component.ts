import { Component } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  constructor(private readonly todoService: TodoService) {}

  todos$ = this.todoService.todos$;
  showCompleted = false;
  fileteredTodos$: Observable<Todo[]> = this.todos$.pipe(
    map(todos => todos.filter(todo => todo.completed === this.showCompleted))
  );
  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe(() => {
      this.todoService.refreshTodos();
    })
  }

  newTodo(title: string) {
    console.log('Adding todo in list component: ');
     this.todoService.addTodo(title).subscribe(() => {
       this.todoService.refreshTodos();
     });
  }

  toggleShow() {
    this.showCompleted = !this.showCompleted;
    this.fileteredTodos$ = this.todos$.pipe(
      map(todos => todos.filter(todo => todo.completed === this.showCompleted))
    );
  }
}
