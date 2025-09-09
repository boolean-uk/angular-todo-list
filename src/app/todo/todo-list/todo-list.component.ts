import { Component, inject } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  //constructor(private readonly todoService: TodoService) {}
  todoService = inject(TodoService)

  todos = this.todoService.getAllTodo();

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo);
  }

  async newTodo(title: string) {
    this.todoService.addTodo(title).subscribe(() => {
    this.todos = this.todoService.getAllTodo(); // refresh the list
    });
  }
}
