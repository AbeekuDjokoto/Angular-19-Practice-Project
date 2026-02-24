import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directive-ngfor-vs-for',
  imports: [CommonModule],
  templateUrl: './structural-directive-ngfor-vs-for.html',
  styleUrl: './structural-directive-ngfor-vs-for.scss',
})
export class StructuralDirectiveNgforVsFor {
  employees: any[] = [
    {
      empName: 'John Doe',
      empNumber: '1234567890',
      empEmail: 'john.doe@example.com',
      empDept: 'IT',
    },
    {
      empName: 'Jane Doe',
      empNumber: '1234567891',
      empEmail: 'jane.doe@example.com',
      empDept: 'HR',
    },
    {
      empName: 'Jim Doe',
      empNumber: '1234567892',
      empEmail: 'jim.doe@example.com',
      empDept: 'IT',
    },
  ];

  companyList: string[] = ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Apple'];
}
