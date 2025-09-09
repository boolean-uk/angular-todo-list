import { Component } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  constructor(private readonly todoService: TodoService) { }
  showCompleted: boolean = false;

  // allTodos = this.todoService.getTodos().;
  todos = this.todoService.getTodos();
  filteredTodos = this.getFilteredTodos();

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe(() => {
      this.todos = this.todoService.getTodos();
      this.filteredTodos = this.getFilteredTodos();

    });
  }

  async newTodo(title: string) {
    this.todoService.addTodo(title).subscribe(() => {
      this.todos = this.todoService.getTodos();
      this.filteredTodos = this.getFilteredTodos();

    });

  }

  toggleCompleted() {
    this.showCompleted = !this.showCompleted;
    this.filteredTodos = this.getFilteredTodos();
  }

  getFilteredTodos(): Observable<Todo[]> {
    return this.todos.pipe(
      map(todos =>
        this.showCompleted ? todos : todos.filter(todo => !todo.completed)
      ));

  }

}
