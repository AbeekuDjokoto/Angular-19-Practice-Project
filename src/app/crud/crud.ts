import { Component, OnInit } from '@angular/core';
import { Crud } from '../services/crud';
import { Iuser } from '../iuser';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Reusuable } from '../reusuable/reusuable';

@Component({
  selector: 'app-crud',
  imports: [CommonModule, Reusuable],
  templateUrl: './crud.html',
  styleUrl: './crud.scss',
})
export class CRUD implements OnInit {
  apiData: Iuser[] = [];
  parentProperty: string = 'CRUD Operations: Kindly find all users';
  constructor(
    private _crud: Crud,
    private router: Router,
  ) {}

  getAllData() {
    this._crud.getData().subscribe((data) => {
      this.apiData = data;
    });
  }

  ngOnInit(): void {
    this.getAllData();
  }

  addNewUser() {
    this.router.navigateByUrl('/adduser');
  }

  onUpdateUser(id: number) {
    this.router.navigate(['/updateuser', id]);
  }

  onViewUser(id: number) {
    this.router.navigate(['/viewuser', id]);
  }

  onDeleteUser(id: number) {
    this._crud.deleteData(id).subscribe((data) => {
      alert('User deleted successfully');
      this.getAllData();
      this.router.navigateByUrl('/crud');
    });
  }
}
