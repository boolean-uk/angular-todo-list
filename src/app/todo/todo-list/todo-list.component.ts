import { Component } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';
import { map } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  public showCompleted = false;
  constructor(private readonly todoService: TodoService) {  }

  public toggleShowCompleted() {this.showCompleted = !this.showCompleted}

  todos = this.todoService.getTodos();

  // filteredTodos() {
  //   return this.todos.pipe();
  // }

  updateTodo(todo: Todo) {
    console.log("updating")
    this.todoService.updateTodo(todo).subscribe({
      error: (err) => console.error("Update failed:", err),
    });
  }

  async newTodo(title: string) {
    await this.todoService.addTodo(title);
    this.todos = this.todoService.getTodos();
  }
}
