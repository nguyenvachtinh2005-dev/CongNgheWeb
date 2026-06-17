import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule,
  Location
} from '@angular/common';

import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {

  api = 'http://localhost:5000/api/users';

  user: any = {};

  isEditing = false;

  showPasswordForm = false;

  // popup
  message = '';
  messageType: 'success' | 'error' | '' = '';

  passwordData = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(
    private http: HttpClient,
    private location: Location,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = localStorage.getItem('id');

    console.log('LOGIN ID = ', id);

    if (!id) {

      this.showMessage(
        'Không tìm thấy thông tin đăng nhập',
        'error'
      );

      return;
    }

    this.loadProfile(Number(id));
  }

  // ======================
  // LOAD PROFILE
  // ======================

  loadProfile(id: number) {

    this.http.get<any>(
      `${this.api}/profile/${id}`
    ).subscribe({

      next: (res) => {

        this.user = res;

        console.log(
          'PROFILE = ',
          this.user
        );

        this.cdr.detectChanges();
      },

      error: (err) => {

        console.log(err);

        this.showMessage(
          'Không tải được hồ sơ',
          'error'
        );
      }

    });

  }

  // ======================
  // POPUP
  // ======================

  showMessage(
    msg: string,
    type: 'success' | 'error'
  ) {

    this.message = msg;
    this.messageType = type;

    this.cdr.detectChanges();
  }

  closeMessage() {

    this.message = '';
    this.messageType = '';

    this.cdr.detectChanges();
  }

  // ======================
  // EDIT
  // ======================

  enableEdit() {
    this.isEditing = true;
  }

  cancelEdit() {

    this.isEditing = false;

    this.loadProfile(this.user.id);
  }

  updateProfile() {

    const data = {
      email: this.user.email,
      phone: this.user.phone
    };

    this.http.put(

      `${this.api}/profile/${this.user.id}`,
      data

    ).subscribe({

      next: () => {

        this.isEditing = false;

        this.showMessage(
          'Cập nhật thông tin thành công',
          'success'
        );

        this.loadProfile(this.user.id);
      },

      error: (err) => {

        console.log(err);

        this.showMessage(
          err.error?.message ||
          'Cập nhật thất bại',
          'error'
        );
      }

    });

  }

  // ======================
  // PASSWORD
  // ======================

  togglePasswordForm() {

    this.showPasswordForm =
      !this.showPasswordForm;
  }

  changePassword() {

    if (!this.passwordData.oldPassword) {

      this.showMessage(
        'Vui lòng nhập mật khẩu hiện tại',
        'error'
      );

      return;
    }

    if (!this.passwordData.newPassword) {

      this.showMessage(
        'Vui lòng nhập mật khẩu mới',
        'error'
      );

      return;
    }

    if (
      this.passwordData.newPassword !==
      this.passwordData.confirmPassword
    ) {

      this.showMessage(
        'Xác nhận mật khẩu không khớp',
        'error'
      );

      return;
    }

    this.http.put(

      `${this.api}/${this.user.id}/password`,

      {
        oldPassword:
          this.passwordData.oldPassword,

        password:
          this.passwordData.newPassword
      }

    ).subscribe({

      next: () => {

        this.passwordData = {
          oldPassword: '',
          newPassword: '',
          confirmPassword: ''
        };

        this.showPasswordForm = false;

        this.showMessage(
          'Đổi mật khẩu thành công',
          'success'
        );
      },

      error: (err) => {

        console.log(err);

        this.showMessage(

          err.error?.message ||
          'Đổi mật khẩu thất bại',

          'error'
        );
      }

    });

  }

  // ======================
  // DISPLAY
  // ======================

  getRole(role: string) {

    const map: any = {

      student: 'Sinh viên',
      teacher: 'Giảng viên',
      admin: 'Quản trị viên'
    };

    return map[role] || role;
  }

  getStatus(status: string) {

    return status === 'active'
      ? 'Đang hoạt động'
      : 'Đã khóa';
  }

  // ======================
  // BACK
  // ======================

  goBack() {
    this.location.back();
  }

}