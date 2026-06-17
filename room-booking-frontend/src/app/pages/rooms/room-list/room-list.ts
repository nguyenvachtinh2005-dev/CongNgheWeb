import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { RoomService } from '../../../services/room.service';

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css'
})
export class RoomList implements OnInit {

  rooms: any[] = [];
  totalPages: number = 1;
  currentPage: number = 1;
  searchKeyword: string = '';
  loading: boolean = false;

  // FILTER BUILDING
  selectedBuilding: string = 'ALL';
  userRole: string = '';
  buildings: string[] = [];

  constructor(
    private roomService: RoomService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
  if (typeof window === 'undefined') {
    return;
  }

  this.userRole =
    localStorage.getItem('role') || '';

  if (this.userRole === 'teacher') {
    this.buildings = [
      'ALL',
      'A1',
      'A2',
      'A3',
      'A8',
      'HT'
    ];
  } else {
    this.buildings = [
      'ALL',
      'A1',
      'A2',
      'A3',
      'A8'
    ];
  }
  this.loadRooms();
}
  loadRooms() {

    if (typeof window === 'undefined') return;

    this.loading = true;
    this.cdr.detectChanges();

    this.roomService.getStudentRooms(
    this.currentPage,
    this.searchKeyword,
    this.selectedBuilding,
    this.userRole
    ).subscribe({
      next: (res: any) => {

        this.rooms = res.rooms || [];
        this.totalPages = res.totalPages || 1;

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (err: any) => {

        console.log('Lỗi:', err);

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterByBuilding(building: string) {

    this.selectedBuilding = building;

    // reset về trang đầu
    this.currentPage = 1;

    this.loadRooms();
  }

  getRoomTypeLabel(type: string): string {

    const map: any = {
      classroom: 'Phòng học',
      large: 'Phòng học lớn',
      small: 'Phòng học nhỏ',
      meeting: 'Phòng họp',
      hall: 'Hội Trường'
    };

    return map[type] || 'Phòng học';
  }

  search() {

    this.currentPage = 1;

    this.loadRooms();
  }

  goPage(page: number) {

    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;

    this.loadRooms();
  }

  getPages(): number[] {

    const pages: number[] = [];

    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }

    return pages;
  }

  goBookRoom(room: any) {

    localStorage.setItem(
      'selectedRoom',
      JSON.stringify(room)
    );

    this.router.navigate(['/booking']);
  }

  goBack() {
    this.router.navigate(['/student']);
  }

  getStatusLabel(status: string): string {

    const map: any = {
      available: 'Còn trống',
      occupied: 'Đang sử dụng',
      maintenance: 'Bảo trì'
    };

    return map[status] || status;
  }

  getStatusClass(status: string): string {

    const map: any = {
      available: 'status-available',
      occupied: 'status-occupied',
      maintenance: 'status-maintenance'
    };

    return map[status] || '';
  }
}