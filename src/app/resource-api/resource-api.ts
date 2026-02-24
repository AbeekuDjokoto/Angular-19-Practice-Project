import { Component, OnInit } from '@angular/core';
import { ResourceService } from '../services/resource';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resource-api',
  imports: [CommonModule],
  templateUrl: './resource-api.html',
  styleUrl: './resource-api.scss',
})
export class ResourceApi implements OnInit {
  apiData: any;
  constructor(private _resource: ResourceService) {}

  ngOnInit(): void {
    this.getAllData();
  }

  getAllData() {
    // this._resource.getAllData().subscribe((data) => {
    //   this.apiData = data;
    // });

    // this.apiData = this._resource.rxResourceData;

    this.apiData = this._resource.resourceData;
  }
}
