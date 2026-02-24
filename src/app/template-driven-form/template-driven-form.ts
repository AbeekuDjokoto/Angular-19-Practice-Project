import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';

@Component({
  selector: 'app-template-driven-form',
  imports: [FormsModule],
  templateUrl: './template-driven-form.html',
  styleUrl: './template-driven-form.scss',
})
export class TemplateDrivenForm implements OnInit {
  userObject: User = {};
  onSubmit(userForm: NgForm) {
    console.log(userForm.value);
  }

  ngOnInit(): void {
    // this.userObject = {
    //   firstName: 'Rahul',
    //   lastName: 'Kumar',
    //   email: 'rahul@gmail.com',
    //   password: '123456',
    //   isChecked: true,
    // };
  }

  setValues(userForm: NgForm) {
    let obj = {
      firstName: 'Rahul',
      lastName: 'Kumar',
      email: 'rahul@gmail.com',
      password: '123456',
      isChecked: true,
    };
    userForm.setValue(obj);
  }

  patchValues(userForm: NgForm) {
    let obj = {
      firstName: 'Rahul Kumar',
      lastName: 'Kumar',
      email: 'rahul@gmail.com',
    };
    userForm.control.patchValue(obj);
  }

  resetValues(userForm: NgForm) {
    userForm.reset();
  }
}
