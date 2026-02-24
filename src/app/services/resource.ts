import { HttpClient } from '@angular/common/http';
import { Injectable, resource } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class ResourceService {
  base_url: string = 'https://fake-store-api.mock.beeceptor.com';

  constructor(private _http: HttpClient) {}

  // getAllData() {
  //   return this._http.get(`${this.base_url}/api/users`);
  // }

  rxResourceData = rxResource({
    stream: () => this._http.get(`${this.base_url}/api/users`),
  });

  resourceData = resource({
    loader: () => fetch(`${this.base_url}/api/users`).then((res) => res.json() as Promise<any[]>),
  });
}
