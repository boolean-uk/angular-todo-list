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

  // todos = this.todoService.todos;

  ngOnInit(): void {
    this.todos$ = this.todoService.getTodos();
    console.log(this.todos$)
  }

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe();
    this.todos$ = this.todoService.getTodos();
  }

  async onTodoCreated(created: boolean) {
    this.todos$ = this.todoService.getTodos();
  }

  // async newTodo(title: string) {
  //   await this.todoService.addTodo(title);
  //   this.todos = this.todoService.todos;
  // }
}
