import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iuser } from '../iuser';

@Injectable({
  providedIn: 'root',
})
export class Crud {
  base_url: string = 'http://localhost:3000/Users';
  constructor(private _http: HttpClient) {}
  getData() {
    return this._http.get<Iuser[]>(this.base_url);
  }

  postData(data: Iuser) {
    return this._http.post<Iuser>(this.base_url, data);
  }

  getDataById(id: number) {
    return this._http.get<Iuser>(`${this.base_url}/${id}`);
  }

  updateData(id: number, data: Iuser) {
    return this._http.put<Iuser>(`${this.base_url}/${id}`, data);
  }

  deleteData(id: number) {
    return this._http.delete<Iuser>(`${this.base_url}/${id}`);
  }
}
