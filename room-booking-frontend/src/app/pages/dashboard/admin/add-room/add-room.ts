import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ChangeDetectorRef, NgZone } from '@angular/core';

import { RoomService } from '../../../../services/room.service';

@Component({
  selector: 'app-add-room',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-room.html',
  styleUrl: './add-room.css'
})
export class AddRoom {

  room: any = {
    building: '',
    floor: '',
    room_name: '',
    room_type: '',
    capacity: '',
    status: 'available',
    note: ''
  };

  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' = 'success';

  private popupTimer: any;

  constructor(
    private roomService: RoomService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  goBack() {
    window.history.back();
  }

  autoDetectRoom() {
    const roomName = this.room.room_name?.trim();
    if (!roomName) return;

    const parts = roomName.split('.');
    if (parts.length !== 2) return;

    this.room.building = parts[0];
    this.room.floor = Number(parts[1][0]);
  }

  openPopup(message: string, type: 'success' | 'error') {

    // clear timer cũ nếu có
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
    }

    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;

    this.cdr.detectChanges();

    // 🔥 đảm bảo Angular zone chạy timeout ổn định
    this.popupTimer = this.zone.run(() => {
      return setTimeout(() => {
        this.showPopup = false;
        this.cdr.detectChanges();
      }, 2000);
    });
  }

  saveRoom() {

    this.roomService.createRoom(this.room).subscribe({
      next: () => {

        this.openPopup('Thêm phòng thành công', 'success');

        // 🔥 QUAN TRỌNG: delay navigate để UI kịp render
        setTimeout(() => {
          this.router.navigate(['/admin/room-management']);
        }, 1500);
      },

      error: (err) => {

        const msg =
          err.status === 400
            ? err.error.message
            : 'Có lỗi xảy ra';

        this.openPopup(msg, 'error');
      }
    });
  }
}