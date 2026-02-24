import { Component, OnInit } from '@angular/core';
import { Crud } from '../services/crud';
import { ActivatedRoute } from '@angular/router';
import { Iuser } from '../iuser';
import { Router } from '@angular/router';
import { Reusuable } from '../reusuable/reusuable';

@Component({
  selector: 'app-view-user',
  imports: [Reusuable],
  templateUrl: './view-user.html',
  styleUrl: './view-user.scss',
})
export class ViewUser implements OnInit {
  userData!: Iuser;
  userId!: {
    uid: number;
  };
  parentProperty: string = 'View User: Kindly view the user';
  constructor(
    private _crud: Crud,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.userId = {
      uid: this.route.snapshot.params['id'],
    };
    this._crud.getDataById(this.userId.uid).subscribe((data) => {
      this.userData = data;
    });
  }

  onClose() {
    this.router.navigateByUrl('/crud');
  }
}
