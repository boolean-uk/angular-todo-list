import { Component } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';
import { filter, map, Observable } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent {
  constructor(private readonly todoService: TodoService) {}

  todos$ = new Observable<Todo[]>();
  filteredTodos$ = new Observable<Todo[]>();

  filterCompleted: boolean = true;

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos() {
    this.todos$ = this.todoService.getTodos();
    this.filteredTodos$ = this.todos$.pipe(
      map((todos: any[]) => todos.filter((todo: { completed: any; }) => this.filterCompleted === !todo.completed))
    );
  }

  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe(() => this.loadTodos());
  }

  async newTodo(title: string) {
    this.todoService.addTodo(title).subscribe(() => {
    this.loadTodos()
  });
  }

  toggleFilter(){
    this.filterCompleted = !this.filterCompleted;
    this.loadTodos()
  }
}
