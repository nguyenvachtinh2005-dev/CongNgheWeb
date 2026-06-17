import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  Router,
  RouterModule,
  NavigationEnd
} from '@angular/router';

import {
  filter
} from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  fullname: string = '';

  showLogoutButton: boolean = false;

  constructor(
    private router: Router
  ) {

    // LOAD USER INFO

    if (typeof window !== 'undefined') {

      this.fullname =
        localStorage.getItem('fullname') || '';

    }

    // CHECK LOGIN

    this.checkLogin();

    // CHECK KHI CHUYỂN TRANG

    this.router.events
      .pipe(
        filter(
          event => event instanceof NavigationEnd
        )
      )
      .subscribe(() => {

        this.checkLogin();

      });

  }

  // CHECK ĐÃ LOGIN HAY CHƯA

  checkLogin() {

    if (typeof window !== 'undefined') {

      const role =
        localStorage.getItem('role');

      this.showLogoutButton =
        role !== null;

      // CẬP NHẬT LẠI FULLNAME

      this.fullname =
        localStorage.getItem('fullname') || '';

    }

  }

  // LOGOUT

  logout() {

    if (typeof window !== 'undefined') {

      localStorage.clear();

    }

    // XÓA THÔNG TIN HIỂN THỊ NGAY

    this.fullname = '';

    this.showLogoutButton = false;

    this.router.navigate(['/']);

  }

  goHome() {

    const role = localStorage.getItem('role');

    if (role === 'admin') {

      this.router.navigate(['/admin']);

    }

    else if (role === 'teacher') {

      this.router.navigate(['/teacher']);

    }

    else if (role === 'student') {

      this.router.navigate(['/student']);

    }

    else {

      this.router.navigate(['/']);

    }

  }

}