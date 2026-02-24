import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sibling1',
  imports: [],
  templateUrl: './sibling1.html',
  styleUrl: './sibling1.scss',
})
export class Sibling1 {
  @Input() sibling1Property: string = '';
  @Output() sibling1Event = new EventEmitter<any>();

  onSubmit(value: string) {
    this.sibling1Event.emit(value);
  }
}
