import { Component, OnInit } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  errorMessage = '';

  constructor(private readonly todoService: TodoService) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe(data => {
      this.todos = data;
    });
  }

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe(updated => {
      const index = this.todos.findIndex(t => t.id === updated.id);
      if (index > -1) this.todos[index] = updated;
    });
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }

  newTodo(title: string) {
  this.todoService.addTodo(title).subscribe({
    next: newTodo => {
      this.todos.push(newTodo);
      this.errorMessage = ''; 
    },
    error: err => {
      if (err.status === 400) {
        this.errorMessage = 'Title must be at least 3 characters long';
      } else {
        this.errorMessage = 'An unexpected error occurred';
      }
    }
  });
}

  get completedTodos(): Todo[] {
  return this.todos.filter(todo => todo.completed);
}

  get activeTodos(): Todo[] {
  return this.todos.filter(todo => !todo.completed);
}
}
