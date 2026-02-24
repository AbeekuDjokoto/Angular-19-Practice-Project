import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reusuable',
  imports: [],
  templateUrl: './reusuable.html',
  styleUrl: './reusuable.scss',
})
export class Reusuable {
  @Input() childProperty: string = 'Hello All: Welcome to Reusable Component';
}
