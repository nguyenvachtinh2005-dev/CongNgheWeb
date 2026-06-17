import {
  Component,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService }
from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {

  email = '';
  password = '';

  emailError = '';
  passwordError = '';

  showPassword = false;

  showMessage = false;
  message = '';
  isSuccess = false;

  userRole = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  login() {

    this.emailError = '';
    this.passwordError = '';

    if (!this.email.trim()) {
      this.emailError = 'Email không được để trống';
      return;
    }

    if (!this.password.trim()) {
      this.passwordError = 'Mật khẩu không được để trống';
      return;
    }

    const data = {
      email: this.email,
      password: this.password
    };

    this.authService.login(data).subscribe({

      next: (res: any) => {

        localStorage.setItem(
          'token',
          res.token
        );

        localStorage.setItem(
          'role',
          res.user.role
        );

        localStorage.setItem(
          'fullname',
          res.user.fullname
        );
        localStorage.setItem(
          'id',
          String(res.user.id)
        );
        localStorage.setItem(
          'user_id',
          String(res.user.user_id)
        );

        this.userRole = res.user.role;

        this.message =
          'Đăng nhập thành công';

        this.isSuccess = true;

        this.showMessage = true;

        this.cdr.detectChanges();

      },

      error: (err) => {

        this.message =
          err?.error?.message ||
          'Đăng nhập thất bại';

        this.isSuccess = false;

        this.showMessage = true;

        this.cdr.detectChanges();

      }

    });

  }

  closeMessage() {
    this.showMessage = false;
  }

  confirmSuccess() {

    this.showMessage = false;

    if (this.userRole === 'student') {

      this.router.navigate(
        ['/student']
      );

    }

    else if (this.userRole === 'teacher') {

      this.router.navigate(
        ['/teacher']
      );

    }

    else {

      this.router.navigate(
        ['/admin']
      );

    }

  }

}