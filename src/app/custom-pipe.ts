import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom',
})
export class CustomPipe implements PipeTransform {
  private DatePipe = new DatePipe('en-US');
  transform(value: any, ...args: any[]): any {
    // if (value === null || value === undefined || value === '') {
    //   return 'NA';
    // } else {
    //   return '+91 ' + value;
    // }
    return this.DatePipe.transform(value, 'dd MMMM yyyy');
  }
}
