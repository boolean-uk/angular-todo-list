import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../models/todo';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.css'],
})
export class TodoItemComponent {
  @Input('todo') todo: Todo | null = null;
  // @Output('update') update = new EventEmitter<Todo>();
  private readonly todoService: TodoService;
  constructor(private readonly service: TodoService) {
    this.todoService = service;
  }

  toggleCompleted(todo: Todo) {
    // if (!this.todo) {
    //   throw new Error('cannot toggle complete on null');
    // }
    // this.update.emit({
    //   ...this.todo,
    //   completed: !this.todo.completed,
    // });
    console.log("CHECKED")
    todo.completed = !todo.completed;
    this.todoService.updateTodo(todo).subscribe();
  }
}
