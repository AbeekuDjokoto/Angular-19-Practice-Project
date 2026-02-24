import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attribute-directive',
  imports: [CommonModule, FormsModule],
  templateUrl: './attribute-directive.html',
  styleUrl: './attribute-directive.scss',
})
export class AttributeDirective {
  textColor: string = 'text-success';

  changeColor(color: string) {
    this.textColor = color;
  }

  isTextGreen: boolean = false;

  userClass: string = '';

  addUserClass() {
    this.userClass = this.userClass;
  }
}
