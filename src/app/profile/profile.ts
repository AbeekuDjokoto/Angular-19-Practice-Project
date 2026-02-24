import { Component, OnInit } from '@angular/core';
import { SharedDataService } from '../services/shared-data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  dummyData: any;
  apiData: any;
  isEligibleForSubscription: boolean = false;
  constructor(private _sharedData: SharedDataService) {
    this.dummyData = this._sharedData.userData;
    this.isEligibleForSubscription = this._sharedData.isEligibleForSubscription();
  }

  ngOnInit(): void {
    this.getData();
    console.log(this.apiData);
  }

  getData() {
    this._sharedData.getUserData().subscribe((data) => {
      this.apiData = data;
    });
  }
}
