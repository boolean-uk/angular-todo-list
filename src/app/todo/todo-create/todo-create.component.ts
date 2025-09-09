import { Component, EventEmitter, Output } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Todo } from '../models/todo';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-todo-create',
  templateUrl: './todo-create.component.html',
  styleUrls: ['./todo-create.component.css'],
})
export class TodoCreateComponent {
  // @Output('newTodo') newTodo = new EventEmitter<string>();

  // todo: string = '';

  // submit() {
  //   this.newTodo.emit(this.todo);
  // }

  @Output("created") created = new EventEmitter<boolean>();

  private readonly todoService: TodoService;
  public todoForm: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private readonly service: TodoService,
  ) {
    this.todoForm = this.formBuilder.group({
      title: ['', Validators.required]
    });
    this.todoService = service;
  }

  addTodo(): void {
    if (this.todoForm.valid) {
      const newTodo: Todo = {
        id: 0,
        title: this.todoForm.value.title,
        completed: false
      };

      this.todoService.addTodo(newTodo).subscribe({
        next: (response) => {
          console.log('Todo added successfully:', response);
          this.todoForm.reset();
          this.created.emit(true);
        },
        error: (err) => {
          console.error('Failed to add todo:', err);
        }
      });
    }
  }
}
