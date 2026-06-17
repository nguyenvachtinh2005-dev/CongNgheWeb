import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { RoomService } from '../../../../services/room.service';

@Component({
  selector: 'app-edit-room',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-room.html',
  styleUrl: './edit-room.css'
})
export class EditRoom implements OnInit {

id!: number;

room: any = {
  id: '',
  building: '',
  floor: '',
  room_name: '',
  room_type: '',
  capacity: '',
  status: '',
  note: ''
};

// ===== POPUP LOGIN/REGISTER STYLE =====
showPopup: boolean = false;
popupMessage: string = '';
popupType: 'success' | 'error' = 'success';

constructor(
  private route: ActivatedRoute,
  private router: Router,
  private roomService: RoomService,
  private cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
  this.id = Number(this.route.snapshot.paramMap.get('id'));
  this.loadRoom();
}

loadRoom() {
  this.roomService.getRoom(this.id).subscribe({
    next: (res: any) => {
      this.room = { ...res };
      this.cdr.detectChanges();
    },
    error: () => {
      this.showToast('Không tìm thấy phòng', 'error');
    }
  });
}

updateRoom() {

  const data = {
    room_type: this.room.room_type,
    capacity: this.room.capacity,
    status: this.room.status,
    note: this.room.note
  };

  this.roomService.updateRoom(this.id, data).subscribe({

    next: () => {

      this.showToast('Cập nhật phòng thành công', 'success');

      setTimeout(() => {
        this.router.navigate(['/admin/room-management']);
      }, 1500);
    },

    error: () => {
      this.showToast('Có lỗi xảy ra khi cập nhật', 'error');
    }

  });
}

// ===== POPUP FUNCTION =====
showToast(msg: string, type: 'success' | 'error') {
  this.popupMessage = msg;
  this.popupType = type;
  this.showPopup = true;

  this.cdr.detectChanges();

  setTimeout(() => {
    this.showPopup = false;
    this.cdr.detectChanges();
  }, 2000);
}

goBack() {
  window.history.back();
}
}