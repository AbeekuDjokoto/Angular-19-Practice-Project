import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Crud } from '../services/crud';
import { Iuser } from '../iuser';
import { Reusuable } from '../reusuable/reusuable';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule, Reusuable],
  templateUrl: './add-user.html',
  styleUrl: './add-user.scss',
})
export class AddUser {
  addUserForm: FormGroup;
  parentProperty: string = 'Add User: Kindly add a new user';
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private _crud: Crud,
  ) {
    this.addUserForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z]+')]],
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onCancel() {
    this.router.navigateByUrl('/crud');
  }

  onSubmit() {
    this._crud.postData(this.addUserForm.value as Iuser).subscribe((data) => {
      this.router.navigateByUrl('/crud');
    });
  }
}
