import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedDataService } from '../services/shared-data';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.scss',
})
export class DataBinding {
  name: string = 'FEDLearning';
  topic: string = 'Data Binding';
  image: string =
    'https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png';
  isEligibleForSubscription: boolean = false;
  dummyData: any;
  constructor(private _sharedData: SharedDataService) {
    this.dummyData = this._sharedData.userData;
    this.isEligibleForSubscription = this._sharedData.isEligibleForSubscription();
  }

  random: string = '';
  currentDate: Date = new Date();

  onSave() {
    alert('Data saved');
  }

  onChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    alert(value);
  }
}
