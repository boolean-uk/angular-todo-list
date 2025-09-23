import {Component} from '@angular/core';
import {TodoService} from '../services/todo.service';
import {Todo} from '../models/todo';
import {TodoToggleService} from "../services/todo-toggle.service";

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  todos: Todo[] = [];

  constructor(
    private readonly _todoService: TodoService,
    readonly toggleService: TodoToggleService,
  ) {
    _todoService.todos.subscribe(values => {
      this.updateTodos(values, toggleService.shouldShowCompleted.value);
    });
    toggleService.shouldShowCompleted.subscribe(shouldShowCompleted => {
      this.updateTodos(_todoService.todos.value, shouldShowCompleted);
    });
  }

  updateTodos(values: Todo[], shouldShowCompleted: boolean) {
    this.todos = values.filter(value => value.completed === shouldShowCompleted);
  }

  updateTodo(todo: Todo) {
    this._todoService.updateTodo(todo);
  }

  newTodo(title: string) {
    this._todoService.addTodo(title);
  }
}
