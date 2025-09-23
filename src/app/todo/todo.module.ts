import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoListComponent } from './todo-list/todo-list.component';
import { TodoCreateComponent } from './todo-create/todo-create.component';
import { TodoItemComponent } from './todo-item/todo-item.component';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import {TodoToggleComponent} from "./todo-toggle/todo-toggle.component";

@NgModule({ declarations: [TodoListComponent, TodoCreateComponent, TodoItemComponent],
    exports: [TodoCreateComponent, TodoListComponent],
  imports: [CommonModule, FormsModule, TodoToggleComponent], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class TodoModule {}
