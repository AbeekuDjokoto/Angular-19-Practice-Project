import { Component, OnInit } from '@angular/core';
import { Crud } from '../services/crud';
import { ActivatedRoute } from '@angular/router';
import { Iuser } from '../iuser';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Reusuable } from '../reusuable/reusuable';

@Component({
  selector: 'app-update-user',
  imports: [ReactiveFormsModule, Reusuable],
  templateUrl: './update-user.html',
  styleUrl: './update-user.scss',
})
export class UpdateUser implements OnInit {
  userData!: Iuser;
  updateUserForm: FormGroup;
  parentProperty: string = 'Update User: Kindly update the user';
  constructor(
    private _crud: Crud,
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
  ) {
    this.updateUserForm = this.fb.group({
      id: [''],
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z]+')]],
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  userId!: {
    uid: number;
  };

  ngOnInit(): void {
    this.userId = {
      uid: this.route.snapshot.params['id'],
    };
    this._crud.getDataById(this.userId.uid).subscribe((data) => {
      this.userData = data;
    });

    // default Values
    this.updateUserForm.setValue({
      id: this.userData.id,
      name: this.userData.name,
      email: this.userData.email,
      username: this.userData.username,
    });
  }

  onCancel() {
    this.router.navigateByUrl('/crud');
  }

  onSubmit() {
    this._crud
      .updateData(this.userData.id, this.updateUserForm.value as Iuser)
      .subscribe((data) => {
        this.router.navigateByUrl('/crud');
      });
  }
}
