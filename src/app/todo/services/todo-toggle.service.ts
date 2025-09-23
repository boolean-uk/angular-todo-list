import { Injectable } from '@angular/core';
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class TodoToggleService {
  shouldShowCompleted = new BehaviorSubject<boolean>(false);

  toggle(){
    this.shouldShowCompleted.next(!this.shouldShowCompleted.value);
  }
}
