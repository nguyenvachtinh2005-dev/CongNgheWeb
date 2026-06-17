import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  api = 'http://localhost:5000/api/bookings';

  constructor(private http: HttpClient) {}

  getNotifications(user_id: number) {
    return this.http.get<any[]>(
      `${this.api}/notifications/${user_id}`
    );
  }
}