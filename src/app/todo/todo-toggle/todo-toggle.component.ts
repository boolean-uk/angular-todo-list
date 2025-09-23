import {Component, EventEmitter, Output} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {TodoToggleService} from "../services/todo-toggle.service";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-todo-toggle',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './todo-toggle.component.html',
  styleUrl: './todo-toggle.component.css'
})
export class TodoToggleComponent {
  shouldShowCompleted: boolean;

  constructor(
    private readonly _toggleService: TodoToggleService,
  ) {
    this.shouldShowCompleted = _toggleService.shouldShowCompleted.value;
    _toggleService.shouldShowCompleted.subscribe(shouldShowCompleted => {
      this.shouldShowCompleted = shouldShowCompleted;
    });
  }

  toggle() {
    this._toggleService.toggle();
  }
}
