import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [RouterLink, CommonModule],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  constructor(private router: Router) {
    console.log('Constructor called');
  }

  onLogin() {
    // user verification logic
    // this.router.navigateByUrl('/structural-directive');
    this.router.navigate(['data-binding']);
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Used for component input property
    console.log('ngOnChanges called');
  }

  ngOnInit(): void {
    // Used for api calls
    console.log('This hook is used for api calls');
  }

  ngDoCheck(): void {
    // Used for every change detection
    console.log('ngDoCheck called');
  }

  ngAfterContentInit(): void {
    // Used for ng-content
    console.log('ngAfterContentInit called');
  }

  ngAfterContentChecked(): void {
    // Used for ng-content
    console.log('ngAfterContentChecked called');
  }
  ngAfterViewInit(): void {
    // use for view child
    console.log('ngAfterViewInit called');
  }
  ngAfterViewChecked(): void {
    // use for view child
    console.log('ngAfterViewChecked called');
  }
  ngOnDestroy(): void {
    // Used for component destruction
    console.log('ngOnDestroy called');
  }
}
