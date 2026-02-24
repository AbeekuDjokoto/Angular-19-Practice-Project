import { Component } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-storage',
  imports: [],
  templateUrl: './storage.html',
  styleUrl: './storage.scss',
})
export class Storage {
  constructor(private cookie: CookieService) {}
  sessionData: string = '';
  setSession() {
    sessionStorage.setItem('name', 'John');
  }

  getSession() {
    this.sessionData = sessionStorage.getItem('name') || '';
  }

  removeSession() {
    sessionStorage.removeItem('name');
  }

  clearSession() {
    sessionStorage.clear();
    this.sessionData = '';
  }

  localData: string = '';
  setLocal() {
    localStorage.setItem('name', 'John');
  }

  getLocal() {
    this.localData = localStorage.getItem('name') || '';
  }

  removeLocal() {
    localStorage.removeItem('name');
  }

  clearLocal() {
    localStorage.clear();
    this.localData = '';
  }

  cookieData: string = '';
  setCookie() {
    this.cookie.set('name', 'John');
  }

  getCookie() {
    this.cookieData = localStorage.getItem('name') || '';
  }

  removeCookie() {
    this.cookie.delete('name');
  }
}
