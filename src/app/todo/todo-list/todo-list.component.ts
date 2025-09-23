import {Component} from '@angular/core';
import {TodoService} from '../services/todo.service';
import {Todo} from '../models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  todos: Todo[] = [];

  constructor(private readonly todoService: TodoService) {
    todoService.todos.subscribe(value => {
      this.todos = value;
    });
  }

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo);
  }

  newTodo(title: string) {
    this.todoService.addTodo(title);
  }
}
