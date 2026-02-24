import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sibling2',
  imports: [],
  templateUrl: './sibling2.html',
  styleUrl: './sibling2.scss',
})
export class Sibling2 {
  @Input() sibling2Property: string = '';
  @Output() sibling2Event = new EventEmitter<any>();

  onSend(value: string) {
    this.sibling2Event.emit(value);
  }
}
