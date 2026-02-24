import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { Child } from '../child/child';
import { Sibling1 } from '../sibling1/sibling1';
import { Sibling2 } from '../sibling2/sibling2';
import { Reusuable } from '../reusuable/reusuable';

@Component({
  selector: 'app-parent',
  imports: [Child, Sibling1, Sibling2, Reusuable],
  templateUrl: './parent.html',
  styleUrl: './parent.scss',
})
export class Parent implements AfterViewInit {
  @ViewChild('reusuable') reusuable!: Reusuable;
  receiveMessage: string = '';
  parentProperty: string = 'This is the parent component data';
  sibling1Data: any;
  sibling2Data: any;

  receiveData(event: string) {
    this.receiveMessage = event;
  }

  receiveEvent1(event: any) {
    this.sibling1Data = event;
  }

  receiveEvent2(event: any) {
    this.sibling2Data = event;
  }

  ngAfterViewInit(): void {
    this.reusuable.childProperty = 'This is the parent component data';
  }
}
