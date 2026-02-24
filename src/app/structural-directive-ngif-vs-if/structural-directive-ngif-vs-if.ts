import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-directive-ngif-vs-if',
  imports: [CommonModule, FormsModule],
  templateUrl: './structural-directive-ngif-vs-if.html',
  styleUrl: './structural-directive-ngif-vs-if.scss',
})
export class StructuralDirectiveNgifVsIf {
  isChecked: boolean = false;
  isVisible: boolean = false;
  input1: string = '';
  input2: string = '';
  onClick() {
    this.isChecked = !this.isChecked;
  }

  show() {
    this.isVisible = true;
  }

  hide() {
    this.isVisible = false;
  }
}
