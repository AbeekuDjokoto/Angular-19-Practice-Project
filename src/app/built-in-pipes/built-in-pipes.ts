import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';
import { CustomPipe } from '../custom-pipe';
import { PurePipe } from '../pure-pipe';
import { ImpurePipe } from '../impure-pipe';

@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule, CustomPipe, PurePipe, ImpurePipe],
  templateUrl: './built-in-pipes.html',
  styleUrl: './built-in-pipes.scss',
})
export class BuiltInPipes {
  mobileNumber: any = null;
  angularPipes: string = 'use pipes to format data in angular templates';
  currentDate: Date = new Date();
  personData = {
    name: 'John Doe',
    age: 20,
    email: 'john.doe@example.com',
    phone: '1234567890',
    address: '123 Main St, Anytown, USA',
  };

  items = of(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']);
}
