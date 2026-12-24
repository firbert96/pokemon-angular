import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseURL } from '../data/data';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  url = baseURL;
  constructor(private http: HttpClient) { }

  // GET request
  getData<T>(params = ''): Observable<T> {
    return this.http.get<T>(`${this.url}${params}`);
  }

}
