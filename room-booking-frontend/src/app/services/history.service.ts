import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  api = 'http://localhost:5000/api/history';

  constructor(private http: HttpClient) {}

  getHistory() {
    return this.http.get<any[]>(this.api);
  }
}