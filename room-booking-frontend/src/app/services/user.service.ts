import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private api = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  // ✅ GET USERS + SEARCH
  getUsers(page: number, search: string = '') {
    return this.http.get(
      `${this.api}?page=${page}&search=${search}`
    );
  }

  disableUser(id: number) {
    return this.http.put(`${this.api}/${id}/disable`, {});
  }

  enableUser(id: number) {
    return this.http.put(`${this.api}/${id}/enable`, {});
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

  deleteMany(ids: number[]) {
    return this.http.post(`${this.api}/bulk-delete`, { ids });
  }

  updatePassword(id: number, password: string) {
    return this.http.put(`${this.api}/${id}/password`, { password });
  }

  // hồ sơ cá nhân
  getProfile(id: number) {
      return this.http.get<any>(`${this.api}/profile/${id}`);
  }

  updateProfile(id: number, data: any) {
    return this.http.put(`${this.api}/profile/${id}`,data);
  }
}