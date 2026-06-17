import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class BookingService {

  api = 'http://localhost:5000/api/bookings';

  constructor(private http: HttpClient) {}
  // admin
  getAll() {
    return this.http.get<any[]>(this.api);
  }

  approve(id: number) {
    return this.http.put(`${this.api}/approve/${id}`, {});
  }

  reject(id: number, admin_note: string) {
    return this.http.put(`${this.api}/reject/${id}`, {
      admin_note
    });
  }
 // [THÊM MỚI] STUDENT
  createBooking(data: any) {
    return this.http.post<any>(this.api, data);
  }

  getBookingsByUser(user_id: number) {
    return this.http.get<any[]>(`${this.api}/user/${user_id}`);
  }

  getNotifications(user_id: number) {
    return this.http.get<any[]>(`${this.api}/notifications/${user_id}`);
  }

  markNotificationRead(id: number) {
    return this.http.put(`${this.api}/notifications/${id}/read`, {});
  }
}
  

