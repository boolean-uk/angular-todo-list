import { Component } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {

  public todos$ = new Observable<Todo[]>();

  constructor(private readonly todoService: TodoService) {}


  ngOnInit(): void {
    this.todos$ = this.todoService.getTodos();
  }

  refreshTodos(): void {
    this.todos$ = this.todoService.getTodos();
  }

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe();
  }

  async newTodo(title: string) {
    await this.todoService.addTodo(title).subscribe();
  }

  completedToggle = true;
  toggleList() {
    this.completedToggle = !this.completedToggle;
  }
}
