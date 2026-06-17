import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private api = 'http://localhost:5000/api/rooms';

  constructor(private http: HttpClient) {}

  // ======================
  // GET ALL ROOMS
  // ======================
  getAllRooms() {
    return this.http.get<any[]>(`${this.api}/all`);
  }

  // ======================
  // GET ROOMS (pagination + search)
  // ======================
  getRooms(page: number, search: string = '') {
    return this.http.get(
      `${this.api}?page=${page}&search=${search}`
    );
  }

  getRoom(id: number) {
    return this.http.get(`${this.api}/${id}`);
  }

  createRoom(data: any) {
    return this.http.post(this.api, data);
  }

  updateRoom(id: number, data: any) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteRoom(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

  deleteMany(ids: number[]) {
    return this.http.delete(this.api, {
      body: { ids }
    });
  }

  updateStatus(id: number, status: string) {
    return this.http.patch(`${this.api}/${id}/status`, {
      status
    });
  }
  getStudentRooms(
  page: number,
  search: string = '',
  building: string = 'ALL',
  role: string = 'student'
  ) {
    return this.http.get(
      `http://localhost:5000/api/rooms/student?page=${page}&search=${search}&building=${building}&role=${role}`
    );
  }
}