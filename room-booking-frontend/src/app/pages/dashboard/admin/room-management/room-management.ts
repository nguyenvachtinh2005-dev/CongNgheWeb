import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { RoomService } from '../../../../services/room.service';

@Component({
  selector: 'app-room-management',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './room-management.html',
  styleUrl: './room-management.css'
})
export class RoomManagement implements OnInit {

  rooms: any[] = [];

  currentPage = 1;
  totalPages = 1;

  selectedIds: number[] = [];
  selectAll = false;

  searchText = '';

  // TOAST
  toastMessage = '';
  showToast = false;

  // CONFIRM MODAL
  showConfirmModal = false;
  confirmMessage = '';
  confirmAction: (() => void) | null = null;

  constructor(
    private roomService: RoomService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadRooms(1);
  }

  goBack() {
    window.history.back();
  }

  get isAllSelected(): boolean {
    return this.rooms.length > 0 &&
      this.selectedIds.length === this.rooms.length;
  }

  loadRooms(page: number) {

    this.roomService
      .getRooms(page, this.searchText)
      .subscribe({

        next: (res: any) => {

          this.rooms = res.rooms || [];

          this.currentPage =
            res.currentPage || 1;

          this.totalPages =
            res.totalPages || 1;

          this.selectedIds = [];
          this.selectAll = false;

          this.cdr.detectChanges();
        },

        error: (err) => {
          console.error(err);
        }

      });
  }

  onSearch() {

  this.roomService
    .getRooms(1, this.searchText)
    .subscribe({

      next: (res: any) => {

        this.rooms = res.rooms || [];

        this.currentPage =
          res.currentPage || 1;

        this.totalPages =
          res.totalPages || 1;

        if (this.rooms.length === 0) {

          this.showMessage(
            'Phòng không tồn tại'
          );
        }

        this.cdr.detectChanges();
      },

      error: (err) => {

        console.error(err);

        this.showMessage(
          'Phòng không tồn tại'
        );
      }

    });

}

  resetSearch() {
    this.searchText = '';
    this.loadRooms(1);
  }

  // ======================
  // TOAST
  // ======================

  showMessage(msg: string) {

    this.toastMessage = msg;
    this.showToast = true;

    this.cdr.detectChanges();

    setTimeout(() => {

      this.showToast = false;

      this.cdr.detectChanges();

    }, 3000);
  }

  // ======================
  // CONFIRM MODAL
  // ======================

  openConfirm(
    message: string,
    action: () => void
  ) {

    this.confirmMessage = message;
    this.confirmAction = action;
    this.showConfirmModal = true;
  }

  closeConfirm() {

    this.showConfirmModal = false;
    this.confirmAction = null;
  }

  confirmYes() {

    const action =
      this.confirmAction;

    this.closeConfirm();

    setTimeout(() => {

      if (action) {
        action();
      }

    }, 0);
  }

  // ======================
  // DELETE ONE
  // ======================

  deleteRoom(id: number) {

    this.openConfirm(
      'Bạn có chắc muốn xóa phòng này?',
      () => {

        this.roomService
          .deleteRoom(id)
          .subscribe({

            next: () => {

              this.showMessage(
                'Xóa phòng thành công'
              );

              this.loadRooms(
                this.currentPage
              );

              this.cdr.detectChanges();
            },

            error: (err) => {

              console.error(err);

              this.showMessage(
                'Xóa thất bại'
              );
            }

          });

      }
    );
  }

  // ======================
  // DELETE MANY
  // ======================

  deleteSelected() {

    if (
      this.selectedIds.length === 0
    ) {

      this.showMessage(
        'Chưa chọn phòng nào'
      );

      return;
    }

    this.openConfirm(
      `Xóa ${this.selectedIds.length} phòng?`,
      () => {

        this.roomService
          .deleteMany(
            this.selectedIds
          )
          .subscribe({

            next: () => {

              this.showMessage(
                'Xóa phòng thành công'
              );

              this.selectedIds = [];
              this.selectAll = false;

              this.loadRooms(
                this.currentPage
              );

              this.cdr.detectChanges();
            },

            error: (err) => {

              console.error(err);

              this.showMessage(
                'Xóa thất bại'
              );
            }

          });

      }
    );
  }

  onSelect(
    id: number,
    event: any
  ) {

    const checked =
      event.target.checked;

    if (checked) {

      if (
        !this.selectedIds.includes(id)
      ) {

        this.selectedIds.push(id);
      }

    } else {

      this.selectedIds =
        this.selectedIds.filter(
          x => x !== id
        );
    }

    this.selectAll =
      this.isAllSelected;
  }

  toggleAll(event: any) {

    const checked =
      event.target.checked;

    if (checked) {

      this.selectedIds =
        this.rooms.map(
          room => room.id
        );

    } else {

      this.selectedIds = [];
    }

    this.selectAll =
      this.isAllSelected;
  }

  changeStatus(room: any) {

    this.roomService
      .updateStatus(
        room.id,
        room.status
      )
      .subscribe({

        next: () => {

          this.showMessage(
            'Cập nhật trạng thái thành công'
          );
        },

        error: (err) => {

          console.error(err);

          this.showMessage(
            'Cập nhật thất bại'
          );
        }

      });
  }

  nextPage() {

    if (
      this.currentPage <
      this.totalPages
    ) {

      this.loadRooms(
        this.currentPage + 1
      );
    }
  }

  prevPage() {

    if (
      this.currentPage > 1
    ) {

      this.loadRooms(
        this.currentPage - 1
      );
    }
  }
}