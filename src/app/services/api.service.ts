import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api/query';

  constructor(private http: HttpClient) {}

  sendQuery(category: string, message: string, location?: string): Observable<any> {
    const payload = { category, message, location };
    return this.http.post(this.apiUrl, payload);
  }
}