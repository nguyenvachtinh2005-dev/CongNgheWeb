import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../../services/user.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement implements OnInit {

  users: any[] = [];

  currentPage = 1;
  totalPages = 1;

  selectedIds: number[] = [];
  selectAll: boolean = false;

  // toast
  toastMessage: string = '';
  showToast: boolean = false;

  // search
  searchText: string = '';

  // confirm modal
  showConfirmModal: boolean = false;
  confirmMessage: string = '';
  confirmAction: (() => void) | null = null;

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadUsers(1);
  }

  // back
  goBack() {
    window.history.back();
  }

  // ======================
  // COMPUTED
  // ======================
  get isAllSelected(): boolean {
    return this.users.length > 0 &&
      this.selectedIds.length === this.users.length;
  }

  // ======================
  // LOAD USERS
  // ======================
  loadUsers(page: number) {
    this.userService.getUsers(page, this.searchText || '').subscribe({
      next: (res: any) => {
        this.users = res?.users || [];
        this.currentPage = res?.currentPage || 1;
        this.totalPages = res?.totalPages || 1;

        this.selectedIds = [];
        this.selectAll = false;

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.users = [];
      }
    });
  }

  // ======================
  // SEARCH
  // ======================
  onSearch() {
    this.loadUsers(1);
  }

  resetSearch() {
    this.searchText = '';
    this.loadUsers(1);
  }

  // ======================
  // TOAST (FIXED)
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
  // CONFIRM MODAL (FIXED CRITICAL)
  // ======================
  openConfirm(message: string, action: () => void) {
    this.confirmMessage = message;
    this.confirmAction = action;
    this.showConfirmModal = true;
  }

  closeConfirm() {
    this.showConfirmModal = false;
    this.confirmAction = null;
  }

  confirmYes() {
    const action = this.confirmAction;

    this.closeConfirm();
    setTimeout(() => {
      if (action) action();
    }, 0);
  }
  // ======================
  // DELETE ONE
  // ======================
  deleteUser(id: number) {
    this.openConfirm("Bạn có chắc muốn xóa tài khoản này?", () => {

      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.showMessage("Xóa tài khoản thành công");
          this.loadUsers(this.currentPage);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.showMessage("Xóa thất bại");
        }
      });

    });
  }

  // ======================
  // DELETE MANY
  // ======================
  deleteSelected() {

    if (this.selectedIds.length === 0) {
      this.showMessage("Chưa chọn tài khoản nào");
      return;
    }

    this.openConfirm(`Xóa ${this.selectedIds.length} tài khoản?`, () => {

      this.userService.deleteMany(this.selectedIds).subscribe({
        next: () => {
          this.showMessage("Xóa tài khoản thành công");

          this.selectedIds = [];
          this.selectAll = false;

          this.loadUsers(this.currentPage);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.showMessage("Xóa thất bại");
        }
      });

    });
  }

  // ======================
  // CHECKBOX SINGLE
  // ======================
  onSelect(id: number, event: any) {
    const checked = event.target.checked;

    if (checked) {
      if (!this.selectedIds.includes(id)) {
        this.selectedIds.push(id);
      }
    } else {
      this.selectedIds = this.selectedIds.filter(x => x !== id);
    }

    this.selectAll = this.isAllSelected;
  }

  // ======================
  // CHECKBOX ALL
  // ======================
  toggleAll(event: any) {
    const checked = event.target.checked;

    if (checked) {
      this.selectedIds = this.users.map(u => u.id);
    } else {
      this.selectedIds = [];
    }

    this.selectAll = this.isAllSelected;
  }

  // ======================
  // LOCK / UNLOCK
  // ======================
  disableUser(id: number) {
    this.userService.disableUser(id).subscribe(() => {
      this.loadUsers(this.currentPage);
    });
  }

  enableUser(id: number) {
    this.userService.enableUser(id).subscribe(() => {
      this.loadUsers(this.currentPage);
    });
  }

  // ======================
  // PAGINATION
  // ======================
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.loadUsers(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.loadUsers(this.currentPage - 1);
    }
  }
  
}